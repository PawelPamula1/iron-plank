// store/appStore.ts
import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserData, PlankSession, Settings, STORAGE_KEYS } from '@/types/models';
import { getISODate } from '@/utils/formatting';
import { calculateStreak } from '@/utils/calculations';

interface AppStore {
  // State
  user: UserData | null;
  sessions: PlankSession[];
  settings: Settings;
  isLoading: boolean;

  // Actions
  loadData: () => Promise<void>;
  saveSession: (session: PlankSession) => Promise<void>;
  updateUser: (updates: Partial<UserData>) => Promise<void>;
  updateSettings: (updates: Partial<Settings>) => Promise<void>;
  setPremium: (isPremium: boolean) => Promise<void>;
  resetData: () => Promise<void>;
}

const DEFAULT_SETTINGS: Settings = {
  notificationsEnabled: false,
  notificationTime: '19:00',
  soundEnabled: true,
  hapticEnabled: true,
  darkMode: false,
};

export const useAppStore = create<AppStore>((set, get) => ({
  user: null,
  sessions: [],
  settings: DEFAULT_SETTINGS,
  isLoading: true,

  /**
   * Load all data from AsyncStorage on app start
   */
  loadData: async () => {
    try {
      set({ isLoading: true });

      const [userData, sessionsData, settingsData, premiumData] =
        await Promise.all([
          AsyncStorage.getItem(STORAGE_KEYS.USER_DATA),
          AsyncStorage.getItem(STORAGE_KEYS.SESSIONS),
          AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
          AsyncStorage.getItem(STORAGE_KEYS.PREMIUM),
        ]);

      set({
        user: userData ? JSON.parse(userData) : null,
        sessions: sessionsData ? JSON.parse(sessionsData) : [],
        settings: settingsData ? JSON.parse(settingsData) : DEFAULT_SETTINGS,
        isLoading: false,
      });

      // Update user premium status if exists
      if (userData && premiumData) {
        const user = JSON.parse(userData);
        const isPremium = JSON.parse(premiumData);
        if (user.isPremium !== isPremium) {
          await get().updateUser({ isPremium });
        }
      }
    } catch (error) {
      console.error('Load data error:', error);
      set({ isLoading: false });
    }
  },

  /**
   * Save a completed plank session
   */
  saveSession: async (session: PlankSession) => {
    const { sessions: currentSessions, user } = get();

    if (!user) return;

    const sessions = [...currentSessions, session];
    await AsyncStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));

    // Update user data
    const newStreak = calculateStreak(user.lastSessionDate, user.streak);
    const newBest = Math.max(user.personalBest, session.duration);
    const newGoal = user.currentGoal + 5; // Always increment by 5

    const updatedUser: UserData = {
      ...user,
      currentGoal: newGoal,
      personalBest: newBest,
      streak: newStreak,
      totalSessions: user.totalSessions + 1,
      lastSessionDate: getISODate(),
    };

    await AsyncStorage.setItem(
      STORAGE_KEYS.USER_DATA,
      JSON.stringify(updatedUser)
    );

    set({ sessions, user: updatedUser });
  },

  /**
   * Update user data
   */
  updateUser: async (updates: Partial<UserData>) => {
    const { user } = get();

    // If no user exists and updates contain all required fields, create new user
    if (!user) {
      // Check if updates is a complete UserData object (initial creation)
      if ('initialTime' in updates && 'currentGoal' in updates && 'createdAt' in updates) {
        const newUser = updates as UserData;
        await AsyncStorage.setItem(
          STORAGE_KEYS.USER_DATA,
          JSON.stringify(newUser)
        );
        set({ user: newUser });
        return;
      }
      // Otherwise, can't update non-existent user
      console.warn('Cannot update user: user does not exist');
      return;
    }

    // Update existing user
    const updatedUser = { ...user, ...updates };
    await AsyncStorage.setItem(
      STORAGE_KEYS.USER_DATA,
      JSON.stringify(updatedUser)
    );
    set({ user: updatedUser });
  },

  /**
   * Update settings
   */
  updateSettings: async (updates: Partial<Settings>) => {
    const { settings } = get();
    const updatedSettings = { ...settings, ...updates };

    await AsyncStorage.setItem(
      STORAGE_KEYS.SETTINGS,
      JSON.stringify(updatedSettings)
    );
    set({ settings: updatedSettings });
  },

  /**
   * Set premium status
   */
  setPremium: async (isPremium: boolean) => {
    await AsyncStorage.setItem(STORAGE_KEYS.PREMIUM, JSON.stringify(isPremium));
    await get().updateUser({ isPremium });
  },

  /**
   * Reset all data (for testing)
   */
  resetData: async () => {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.USER_DATA,
      STORAGE_KEYS.SESSIONS,
      STORAGE_KEYS.SETTINGS,
      STORAGE_KEYS.PREMIUM,
      STORAGE_KEYS.ONBOARDING_COMPLETE,
    ]);

    set({
      user: null,
      sessions: [],
      settings: DEFAULT_SETTINGS,
    });
  },
}));

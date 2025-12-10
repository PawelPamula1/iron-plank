# CLAUDE.md - Complete Build Specification

**App Name:** Iron Plank  
**Tagline:** Forge Your Core  
**Framework:** React Native (Expo)  
**Language:** TypeScript  
**Build Time:** 2 weeks  
**Developer:** Build this for me step by step

---

## 🎯 PROJECT OVERVIEW

Iron Plank is a minimalist plank training app that progressively increases user endurance through daily challenges. Users establish a baseline plank time, then add 5 seconds daily. Features streak tracking, progress visualization, and motivational notifications.

**Core Value Proposition:** Help users build a consistent plank habit with progressive difficulty and positive reinforcement.

**Key Features:**

- Progressive daily challenges (+5 seconds per day)
- Streak tracking with fire emoji motivation
- Clean, focused timer interface (no distractions during workout)
- Smart ad placement (free tier)
- Premium upgrade ($2.99 one-time)
- Daily reminder notifications
- Progress charts and statistics

---

## 🏗️ TECHNICAL STACK

```
Core:
- React Native: Expo SDK 50+
- TypeScript: Strict mode enabled
- Navigation: Expo Router (file-based routing)

State & Data:
- State Management: Zustand
- Local Storage: @react-native-async-storage/async-storage

Monetization:
- Ads: react-native-google-mobile-ads
- In-App Purchases: react-native-iap

UI & Feedback:
- Charts: react-native-chart-kit
- Icons: @expo/vector-icons (Ionicons)
- Haptics: expo-haptics
- Sound: expo-av
- Notifications: expo-notifications
```

---

## 🎨 DESIGN SYSTEM

### Colors

```typescript
// constants/Colors.ts
export const Colors = {
  // Primary palette
  primary: "#FF6B35", // Energetic Orange (CTAs, active states)
  secondary: "#004E89", // Deep Blue (accents)
  accent: "#FFD23F", // Gold (achievements, PRs)

  // Backgrounds
  background: "#FFFFFF", // White (main background)
  surface: "#F7F9FC", // Light Gray (cards)

  // Text
  textPrimary: "#1A1A1A", // Almost Black (main text)
  textSecondary: "#6B7280", // Gray (secondary text)

  // Functional
  success: "#10B981", // Green (goal reached)
  error: "#EF4444", // Red (errors)
  border: "#E5E7EB", // Light border

  // Timer states
  timerNormal: "#1A1A1A", // Default timer color
  timerGoal: "#10B981", // When goal is reached
  timerRecord: "#FFD23F", // When beating personal record
};
```

### Typography

```typescript
// constants/Fonts.ts
export const Fonts = {
  // Headings
  h1: {
    fontSize: 32,
    fontWeight: "700" as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: "600" as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 18,
    fontWeight: "600" as const,
    lineHeight: 24,
  },

  // Body
  bodyLarge: {
    fontSize: 16,
    fontWeight: "400" as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 14,
    fontWeight: "400" as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: "400" as const,
    lineHeight: 16,
  },

  // Special
  timer: {
    fontSize: 72,
    fontWeight: "700" as const,
    fontFamily: "monospace" as const,
    lineHeight: 80,
  },
};
```

### Spacing

```typescript
// constants/Layout.ts
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};

export const Shadows = {
  small: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
};
```

---

## 📊 DATA MODELS

```typescript
// types/models.ts

export interface UserData {
  initialTime: number; // Initial baseline in seconds
  currentGoal: number; // Today's target in seconds
  personalBest: number; // All-time best in seconds
  streak: number; // Current consecutive days
  totalSessions: number; // Total completed planks
  lastSessionDate: string; // ISO date string (YYYY-MM-DD)
  isPremium: boolean; // Premium status
  createdAt: string; // ISO timestamp
}

export interface PlankSession {
  id: string; // Unique ID (use nanoid or uuid)
  date: string; // ISO date (YYYY-MM-DD)
  duration: number; // Time held in seconds
  goal: number; // Goal at that time
  goalMet: boolean; // Did they hit goal?
  newRecord: boolean; // Was this a new PR?
  timestamp: string; // ISO timestamp (full date+time)
}

export interface Settings {
  notificationsEnabled: boolean;
  notificationTime: string; // HH:mm format (24-hour)
  soundEnabled: boolean;
  hapticEnabled: boolean;
  darkMode: boolean; // For future implementation
}

export interface AppState {
  user: UserData | null;
  sessions: PlankSession[];
  settings: Settings;
  isPremium: boolean;
}

// Storage keys
export const STORAGE_KEYS = {
  USER_DATA: "@iron_plank_user",
  SESSIONS: "@iron_plank_sessions",
  SETTINGS: "@iron_plank_settings",
  PREMIUM: "@iron_plank_premium",
  ONBOARDING_COMPLETE: "@iron_plank_onboarded",
} as const;
```

---

## 🗂️ PROJECT STRUCTURE

```
iron-plank/
├── app/
│   ├── _layout.tsx                    # Root layout with providers
│   ├── index.tsx                      # Entry point (redirect logic)
│   │
│   ├── (onboarding)/                  # Onboarding flow
│   │   ├── _layout.tsx                # Onboarding layout
│   │   ├── welcome.tsx                # Screen 1: Welcome
│   │   ├── how-it-works.tsx           # Screen 2: How it works
│   │   └── ready.tsx                  # Screen 3: Ready to start
│   │
│   ├── initial-test.tsx               # Baseline plank test
│   │
│   ├── (tabs)/                        # Main app tabs
│   │   ├── _layout.tsx                # Tab layout
│   │   ├── home.tsx                   # Home screen (main)
│   │   ├── progress.tsx               # Progress/Stats
│   │   └── settings.tsx               # Settings
│   │
│   ├── timer.tsx                      # Active plank timer
│   ├── completion.tsx                 # Post-plank results
│   └── premium.tsx                    # Premium upgrade modal
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx                 # Reusable button component
│   │   ├── Card.tsx                   # Container card
│   │   ├── StatBox.tsx                # Stat display box
│   │   ├── ProgressRing.tsx           # Circular progress indicator
│   │   ├── TextButton.tsx             # Text-only button
│   │   └── SettingRow.tsx             # Settings row component
│   │
│   ├── AdBanner.tsx                   # Banner ad (AdMob)
│   ├── InterstitialAd.tsx             # Full-screen ad
│   ├── WeekCalendar.tsx               # Weekly progress calendar
│   ├── ProgressChart.tsx              # Line chart for progress
│   ├── SessionList.tsx                # Recent sessions list
│   ├── PremiumCard.tsx                # Upgrade CTA card
│   ├── Pagination.tsx                 # Onboarding dots
│   └── FeatureRow.tsx                 # Premium feature item
│
├── store/
│   └── appStore.ts                    # Zustand store (main state)
│
├── hooks/
│   ├── useTimer.ts                    # Timer logic & controls
│   ├── useNotifications.ts            # Notification setup
│   ├── usePurchase.ts                 # IAP logic
│   ├── useStorage.ts                  # AsyncStorage wrapper
│   └── useFeedback.ts                 # Haptic & sound feedback
│
├── utils/
│   ├── calculations.ts                # Time/streak calculations
│   ├── notifications.ts               # Notification helpers
│   ├── formatting.ts                  # Date/time formatting
│   └── constants.ts                   # App-wide constants
│
├── constants/
│   ├── Colors.ts                      # Design system colors
│   ├── Fonts.ts                       # Typography system
│   └── Layout.ts                      # Spacing & shadows
│
├── types/
│   └── models.ts                      # TypeScript interfaces
│
└── assets/
    ├── sounds/                        # Audio files
    │   ├── start.mp3                  # Plank start sound
    │   ├── tick.mp3                   # 10-second tick
    │   └── complete.mp3               # Goal reached celebration
    └── images/
        ├── icon.png                   # App icon
        ├── adaptive-icon.png          # Android adaptive icon
        └── splash.png                 # Splash screen
```

---

## 🔧 CORE UTILITIES

### Time Formatting

```typescript
// utils/formatting.ts

/**
 * Format seconds to MM:SS display
 * Example: 90 seconds -> "1:30"
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

/**
 * Format date to relative string
 * Example: "Today", "Yesterday", "2 days ago"
 */
export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - date.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;

  return date.toLocaleDateString();
}

/**
 * Get ISO date string (YYYY-MM-DD)
 */
export function getISODate(date: Date = new Date()): string {
  return date.toISOString().split("T")[0];
}
```

### Calculations

```typescript
// utils/calculations.ts

/**
 * Calculate current streak based on last session date
 * Rules:
 * - Same day: maintain streak
 * - Yesterday: increment streak
 * - 2+ days ago: reset to 1
 */
export function calculateStreak(
  lastSessionDate: string,
  currentStreak: number
): number {
  const today = getISODate();
  const yesterday = getISODate(new Date(Date.now() - 86400000));

  if (lastSessionDate === today) {
    // Already did plank today
    return currentStreak;
  } else if (lastSessionDate === yesterday) {
    // Did plank yesterday, increment
    return currentStreak + 1;
  } else {
    // Missed days, reset
    return 1;
  }
}

/**
 * Calculate next goal time
 * - Completed: +5 seconds
 * - Missed: -5 seconds (minimum 30s)
 */
export function calculateNextGoal(
  currentGoal: number,
  sessionCompleted: boolean
): number {
  if (sessionCompleted) {
    return currentGoal + 5;
  } else {
    return Math.max(currentGoal - 5, 30); // Minimum 30 seconds
  }
}

/**
 * Check if session was completed today
 */
export function wasCompletedToday(sessions: PlankSession[]): boolean {
  const today = getISODate();
  return sessions.some((session) => session.date === today);
}

/**
 * Get sessions for current week
 */
export function getWeekSessions(sessions: PlankSession[]): boolean[] {
  const week = Array(7).fill(false);
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (6 - i)); // Monday to Sunday
    const dateStr = getISODate(date);

    week[i] = sessions.some((s) => s.date === dateStr);
  }

  return week;
}

/**
 * Calculate statistics from sessions
 */
export function calculateStats(sessions: PlankSession[]) {
  if (sessions.length === 0) {
    return {
      total: 0,
      average: 0,
      best: 0,
      totalTime: 0,
    };
  }

  const durations = sessions.map((s) => s.duration);
  const totalTime = durations.reduce((sum, d) => sum + d, 0);

  return {
    total: sessions.length,
    average: Math.round(totalTime / sessions.length),
    best: Math.max(...durations),
    totalTime,
  };
}

/**
 * Generate unique ID
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}
```

---

## 🎣 CORE HOOKS

### useTimer Hook

```typescript
// hooks/useTimer.ts
import { useState, useRef, useEffect } from "react";

export function useTimer() {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const start = () => {
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);
  };

  const pause = () => {
    setIsRunning(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const stop = () => {
    pause();
    setElapsedTime(0);
  };

  const reset = () => {
    setElapsedTime(0);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return {
    elapsedTime,
    isRunning,
    start,
    pause,
    stop,
    reset,
  };
}
```

### useFeedback Hook

```typescript
// hooks/useFeedback.ts
import * as Haptics from "expo-haptics";
import { Audio } from "expo-av";
import { useAppStore } from "@/store/appStore";

export function useFeedback() {
  const { settings } = useAppStore();

  const playHaptic = async (type: "light" | "medium" | "heavy" | "success") => {
    if (!settings.hapticEnabled) return;

    switch (type) {
      case "light":
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case "medium":
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case "heavy":
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        break;
      case "success":
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Success
        );
        break;
    }
  };

  const playSound = async (sound: "start" | "tick" | "complete") => {
    if (!settings.soundEnabled) return;

    try {
      const soundFile = {
        start: require("@/assets/sounds/start.mp3"),
        tick: require("@/assets/sounds/tick.mp3"),
        complete: require("@/assets/sounds/complete.mp3"),
      }[sound];

      const { sound: audioSound } = await Audio.Sound.createAsync(soundFile);
      await audioSound.playAsync();

      // Unload after playing
      audioSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          audioSound.unloadAsync();
        }
      });
    } catch (error) {
      console.error("Sound playback error:", error);
    }
  };

  return {
    playHaptic,
    playSound,
  };
}
```

---

## 💾 STATE MANAGEMENT (ZUSTAND)

```typescript
// store/appStore.ts
import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserData, PlankSession, Settings, STORAGE_KEYS } from "@/types/models";
import { calculateStreak, getISODate } from "@/utils/calculations";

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
  notificationTime: "19:00",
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
      console.error("Load data error:", error);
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
    if (!user) return;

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
```

---

## 📱 KEY SCREENS IMPLEMENTATION

### 1. Entry Point & Redirect

```typescript
// app/index.tsx
import { useEffect } from "react";
import { useRouter } from "expo-router";
import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { STORAGE_KEYS } from "@/types/models";
import { Colors } from "@/constants/Colors";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    checkOnboarding();
  }, []);

  async function checkOnboarding() {
    try {
      const hasOnboarded = await AsyncStorage.getItem(
        STORAGE_KEYS.ONBOARDING_COMPLETE
      );

      // Wait a moment for splash effect
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (hasOnboarded) {
        router.replace("/(tabs)/home");
      } else {
        router.replace("/(onboarding)/welcome");
      }
    } catch (error) {
      console.error("Onboarding check error:", error);
      router.replace("/(onboarding)/welcome");
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iron Plank</Text>
      <Text style={styles.tagline}>Forge Your Core</Text>
      <ActivityIndicator
        size="large"
        color={Colors.primary}
        style={styles.loader}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: 48,
    fontWeight: "700",
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    color: Colors.textSecondary,
    marginBottom: 48,
  },
  loader: {
    marginTop: 24,
  },
});
```

### 2. Timer Screen (Most Critical)

```typescript
// app/timer.tsx
import { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useTimer } from "@/hooks/useTimer";
import { useFeedback } from "@/hooks/useFeedback";
import { useAppStore } from "@/store/appStore";
import { Button } from "@/components/ui/Button";
import { ProgressRing } from "@/components/ui/ProgressRing";
import { formatTime } from "@/utils/formatting";
import { generateId, getISODate } from "@/utils/calculations";
import { Colors, Fonts, Spacing } from "@/constants";
import { PlankSession } from "@/types/models";

export default function TimerScreen() {
  const router = useRouter();
  const { user, saveSession } = useAppStore();
  const { elapsedTime, isRunning, start, pause } = useTimer();
  const { playHaptic, playSound } = useFeedback();

  const [hasPlayedGoalSound, setHasPlayedGoalSound] = useState(false);

  if (!user) {
    router.back();
    return null;
  }

  const progress = Math.min(elapsedTime / user.currentGoal, 1);
  const hitGoal = elapsedTime >= user.currentGoal;
  const newRecord = elapsedTime > user.personalBest;

  // Determine timer color based on state
  const timerColor = newRecord
    ? Colors.timerRecord
    : hitGoal
    ? Colors.timerGoal
    : Colors.timerNormal;

  // Haptic feedback every 10 seconds
  useEffect(() => {
    if (isRunning && elapsedTime > 0 && elapsedTime % 10 === 0) {
      playHaptic("light");
    }
  }, [elapsedTime, isRunning]);

  // Play celebration when goal is reached
  useEffect(() => {
    if (hitGoal && !hasPlayedGoalSound) {
      playSound("complete");
      playHaptic("success");
      setHasPlayedGoalSound(true);
    }
  }, [hitGoal, hasPlayedGoalSound]);

  async function handleComplete() {
    if (elapsedTime === 0) return;

    const session: PlankSession = {
      id: generateId(),
      date: getISODate(),
      duration: elapsedTime,
      goal: user.currentGoal,
      goalMet: elapsedTime >= user.currentGoal,
      newRecord: elapsedTime > user.personalBest,
      timestamp: new Date().toISOString(),
    };

    await saveSession(session);

    router.replace({
      pathname: "/completion",
      params: {
        duration: elapsedTime,
        goal: user.currentGoal,
        goalMet: session.goalMet,
        newRecord: session.newRecord,
      },
    });
  }

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      {/* Close button */}
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => router.back()}
      >
        <Ionicons name="close" size={32} color={Colors.textPrimary} />
      </TouchableOpacity>

      {/* Timer display */}
      <View style={styles.timerContainer}>
        <Text style={[styles.timer, { color: timerColor }]}>
          {formatTime(elapsedTime)}
        </Text>

        <Text style={styles.goalText}>
          Goal: {formatTime(user.currentGoal)}
        </Text>

        {newRecord && <Text style={styles.recordBadge}>🏆 New Record!</Text>}

        <ProgressRing
          progress={progress}
          size={200}
          strokeWidth={12}
          color={timerColor}
        />
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        {!isRunning ? (
          <Button
            title="Start"
            onPress={() => {
              start();
              playSound("start");
            }}
            size="large"
            style={styles.button}
          />
        ) : (
          <>
            <Button
              title="Pause"
              onPress={pause}
              variant="secondary"
              style={styles.button}
            />
            <Button
              title="I'm Done"
              onPress={handleComplete}
              variant="primary"
              style={styles.button}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  closeButton: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
    zIndex: 10,
    padding: Spacing.sm,
  },
  timerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  timer: {
    ...Fonts.timer,
    marginBottom: Spacing.md,
  },
  goalText: {
    ...Fonts.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  recordBadge: {
    ...Fonts.h3,
    color: Colors.accent,
    marginBottom: Spacing.lg,
  },
  controls: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  button: {
    width: "100%",
  },
});
```

### 3. Home Screen

```typescript
// app/(tabs)/home.tsx
import { ScrollView, View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useAppStore } from "@/store/appStore";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WeekCalendar } from "@/components/WeekCalendar";
import { AdBanner } from "@/components/AdBanner";
import { formatTime } from "@/utils/formatting";
import { wasCompletedToday } from "@/utils/calculations";
import { Colors, Fonts, Spacing } from "@/constants";

export default function HomeScreen() {
  const router = useRouter();
  const { user, sessions } = useAppStore();

  if (!user) return null;

  const todayCompleted = wasCompletedToday(sessions);
  const isPremium = user.isPremium;

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <Text style={styles.title}>Iron Plank</Text>

        {/* Stats Card */}
        <Card style={styles.statsCard}>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statEmoji}>🔥</Text>
              <Text style={styles.statValue}>{user.streak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.stat}>
              <Text style={styles.statLabel}>Goal</Text>
              <Text style={styles.statValue}>
                {formatTime(user.currentGoal)}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.stat}>
              <Text style={styles.statLabel}>Best</Text>
              <Text style={styles.statValue}>
                {formatTime(user.personalBest)}
              </Text>
            </View>
          </View>
        </Card>

        {/* Today's Challenge */}
        <Text style={styles.sectionTitle}>Today's Challenge</Text>
        <Card style={styles.challengeCard}>
          <Text style={styles.challengeTime}>
            {formatTime(user.currentGoal)}
          </Text>
          <Button
            title={todayCompleted ? "✓ Completed Today" : "Start Plank →"}
            onPress={() => router.push("/timer")}
            disabled={todayCompleted}
            variant={todayCompleted ? "success" : "primary"}
            size="large"
          />
        </Card>

        {/* Weekly Calendar */}
        <Text style={styles.sectionTitle}>This Week</Text>
        <WeekCalendar sessions={sessions} />
      </ScrollView>

      {/* Banner Ad (free users only) */}
      {!isPremium && <AdBanner />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  title: {
    ...Fonts.h1,
    color: Colors.textPrimary,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  statsCard: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.lg,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statEmoji: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  statValue: {
    ...Fonts.h2,
    color: Colors.textPrimary,
  },
  statLabel: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.border,
  },
  sectionTitle: {
    ...Fonts.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  challengeCard: {
    alignItems: "center",
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  challengeTime: {
    fontSize: 48,
    fontWeight: "700",
    color: Colors.primary,
    marginBottom: Spacing.lg,
  },
});
```

---

## 🎯 STEP-BY-STEP BUILD INSTRUCTIONS

### Phase 1: Project Setup (Day 1)

**Step 1: Create Project**

```bash
npx create-expo-app iron-plank --template blank-typescript
cd iron-plank
```

**Step 2: Install Dependencies**

```bash
npm install zustand @react-native-async-storage/async-storage expo-notifications react-native-google-mobile-ads react-native-iap react-native-chart-kit expo-haptics expo-av expo-router react-native-safe-area-context react-native-screens
```

**Step 3: Create Directory Structure**

```bash
mkdir -p app/{onboarding,tabs} components/{ui} store hooks utils constants types assets/{sounds,images}
```

**Step 4: Setup Expo Router**
Create or update `app.json`:

```json
{
  "expo": {
    "name": "Iron Plank",
    "slug": "iron-plank",
    "scheme": "ironplank",
    "plugins": ["expo-router"]
  }
}
```

### Phase 2: Design System (Day 1)

Create these files:

- `constants/Colors.ts` - Copy color palette from this spec
- `constants/Fonts.ts` - Copy typography from this spec
- `constants/Layout.ts` - Copy spacing from this spec
- `types/models.ts` - Copy all interfaces

### Phase 3: Core Utilities (Day 2)

Create these files in order:

1. `utils/formatting.ts` - Time/date formatting
2. `utils/calculations.ts` - Streak/goal calculations
3. `store/appStore.ts` - Zustand store
4. `hooks/useTimer.ts` - Timer hook
5. `hooks/useFeedback.ts` - Haptic/sound hook

### Phase 4: UI Components (Day 2-3)

Create these components:

1. `components/ui/Button.tsx` - Primary button
2. `components/ui/Card.tsx` - Container card
3. `components/ui/ProgressRing.tsx` - Circular progress
4. `components/ui/StatBox.tsx` - Stat display
5. `components/WeekCalendar.tsx` - Weekly calendar

### Phase 5: Core Screens (Day 3-4)

Build in this order:

1. `app/index.tsx` - Entry point
2. `app/(tabs)/home.tsx` - Home screen
3. `app/timer.tsx` - Timer screen
4. `app/completion.tsx` - Results screen

### Phase 6: Onboarding (Day 5)

Create onboarding flow:

1. `app/(onboarding)/welcome.tsx`
2. `app/(onboarding)/how-it-works.tsx`
3. `app/(onboarding)/ready.tsx`
4. `app/initial-test.tsx`

### Phase 7: Settings & Stats (Day 6)

1. `app/(tabs)/settings.tsx` - Settings screen
2. `app/(tabs)/progress.tsx` - Progress screen
3. `components/SessionList.tsx` - Session history
4. `components/ProgressChart.tsx` - Chart component

### Phase 8: Monetization (Day 7)

1. `components/AdBanner.tsx` - Banner ads
2. `components/InterstitialAd.tsx` - Full-screen ads
3. `app/premium.tsx` - Premium upgrade
4. `hooks/usePurchase.ts` - IAP logic

### Phase 9: Polish (Day 8-10)

- Add animations
- Test on real devices
- Fix bugs
- Optimize performance
- Add sound files
- Create app icon

### Phase 10: Submission Prep (Day 11-14)

- Create app store screenshots
- Write descriptions
- Submit to TestFlight
- Submit to Google Play (closed testing)
- Test with beta users

---

## 🚀 COMMANDS FOR CLAUDE CODE

After you paste this file into your project, use these commands:

### Initial Setup

```
Read IRON_PLANK.md and set up the complete project structure with all directories and base files as specified
```

### Build Core Functionality

```
Implement the complete timer screen with all logic from IRON_PLANK.md, including haptic feedback, sound effects, and progress tracking
```

### Build Home Screen

```
Create the home screen as specified in IRON_PLANK.md with stats card, challenge card, and weekly calendar
```

### Implement State Management

```
Build the Zustand store from IRON_PLANK.md with all actions for saving sessions, updating user data, and managing settings
```

### Create Utility Functions

```
Implement all utility functions from IRON_PLANK.md including time formatting, streak calculations, and date helpers
```

### Build UI Components

```
Create all reusable UI components from IRON_PLANK.md: Button, Card, ProgressRing, StatBox, and WeekCalendar
```

### Implement Onboarding

```
Build the complete onboarding flow as specified in IRON_PLANK.md with all three screens and initial test
```

### Add Monetization

```
Implement AdMob integration and premium purchase flow from IRON_PLANK.md
```

---

## ✅ VERIFICATION CHECKLIST

After Claude Code builds each section, verify:

### ✅ Timer Screen

- [ ] Timer counts up accurately (compare with stopwatch)
- [ ] Start/pause/stop buttons work
- [ ] Color changes when hitting goal (green)
- [ ] Color changes for new record (gold)
- [ ] Haptic feedback every 10 seconds
- [ ] Sound plays when goal is reached
- [ ] Progress ring animates smoothly
- [ ] Can complete and save session

### ✅ Home Screen

- [ ] Stats card shows correct data (streak, goal, best)
- [ ] Challenge card displays today's goal
- [ ] "Start Plank" button works
- [ ] "Completed" state after finishing plank
- [ ] Weekly calendar shows checkmarks correctly
- [ ] Data persists after app restart

### ✅ Data Persistence

- [ ] User data saves to AsyncStorage
- [ ] Sessions save correctly
- [ ] Settings save and load
- [ ] Streak calculates correctly
- [ ] Goal increments by 5 seconds
- [ ] Personal best updates when beaten

### ✅ Onboarding

- [ ] First launch shows onboarding
- [ ] Can swipe through screens
- [ ] Initial test works
- [ ] Sets up user data correctly
- [ ] Redirects to home after completion

### ✅ Settings

- [ ] Notification toggle works
- [ ] Time picker updates notification time
- [ ] Sound toggle works
- [ ] Haptic toggle works
- [ ] Premium card appears for free users

---

## 🎨 ADDITIONAL NOTES

### Colors Usage Guide

- **Primary (#FF6B35)**: All CTAs, active states, main actions
- **Success (#10B981)**: Goal reached states, completed badges
- **Accent (#FFD23F)**: New records, achievements, special moments
- **Surface (#F7F9FC)**: Card backgrounds, elevated elements
- **Text Primary (#1A1A1A)**: All main text
- **Text Secondary (#6B7280)**: Labels, secondary info

### Typography Usage

- **H1 (32px)**: Screen titles only
- **H2 (24px)**: Section headers
- **H3 (18px)**: Card titles
- **Timer (72px)**: Timer display only
- **Body (14px)**: Most text content

### Spacing Consistency

- Screen padding: `Spacing.lg` (24px)
- Card padding: `Spacing.md` (16px)
- Element gaps: `Spacing.md` (16px)
- Section spacing: `Spacing.lg` (24px)

---

## 🐛 COMMON ISSUES & SOLUTIONS

### Issue: Timer not accurate

**Solution**: Ensure `setInterval` uses 1000ms and isn't affected by app backgrounding

### Issue: Haptics not working

**Solution**: Test on real device (doesn't work in simulator)

### Issue: Data not persisting

**Solution**: Check AsyncStorage keys are correct, use `loadData()` on app start

### Issue: Notifications not showing

**Solution**: Request permissions properly, test time picker sets correct format

### Issue: Ads not displaying

**Solution**: Use test ad IDs first, ensure AdMob account is setup

---

## 📱 TESTING CHECKLIST

### Device Testing

- [ ] Test on real iPhone (iOS 15+)
- [ ] Test on real Android (API 29+)
- [ ] Test timer accuracy with stopwatch
- [ ] Test haptic feedback
- [ ] Test sound effects
- [ ] Test notifications (schedule 1 min ahead)

### Data Testing

- [ ] Complete multiple sessions
- [ ] Check streak increments correctly
- [ ] Test missing a day (streak resets)
- [ ] Test goal increases by 5 seconds
- [ ] Test personal best updates
- [ ] Restart app (data persists?)

### Edge Cases

- [ ] What if user closes app during timer?
- [ ] What if user changes date/time?
- [ ] What if 0 seconds plank? (shouldn't save)
- [ ] What happens after 1 year? (1000+ sessions)

---

## 🎯 SUCCESS CRITERIA

**MVP is complete when:**

- ✅ User can complete onboarding
- ✅ User can do initial plank test
- ✅ User can do daily planks with timer
- ✅ Streak tracks correctly
- ✅ Goal increases by 5 seconds daily
- ✅ Progress shows in calendar
- ✅ Data persists between sessions
- ✅ Notifications work (daily reminder)
- ✅ Ads display for free users
- ✅ App doesn't crash
- ✅ Works on both iOS and Android

---

## 🚀 POST-MVP ENHANCEMENTS

After core app is working, add:

### Version 1.1

- Dark mode
- Multiple plank variations (side plank, etc.)
- Custom time increments
- Achievement badges

### Version 1.2

- Apple Health integration
- Home screen widget
- Social sharing
- Leaderboards

### Version 2.0

- Full workout routines
- Video tutorials
- Form checker (camera + ML)
- Community features

---

**END OF SPECIFICATION**

This document contains everything needed to build Iron Plank from scratch. Use it with Claude Code to build systematically, one section at a time.

**Start with:** Project setup and design system
**Then:** Core functionality (timer, home, data)
**Finally:** Polish and submission

Good luck building! 💪🔥

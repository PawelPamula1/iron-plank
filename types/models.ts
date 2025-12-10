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
  USER_DATA: '@iron_plank_user',
  SESSIONS: '@iron_plank_sessions',
  SETTINGS: '@iron_plank_settings',
  PREMIUM: '@iron_plank_premium',
  ONBOARDING_COMPLETE: '@iron_plank_onboarded',
} as const;

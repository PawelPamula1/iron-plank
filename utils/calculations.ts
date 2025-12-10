// utils/calculations.ts
import { PlankSession } from '@/types/models';
import { getISODate } from './formatting';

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

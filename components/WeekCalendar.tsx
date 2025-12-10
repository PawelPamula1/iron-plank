// components/WeekCalendar.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PlankSession } from '@/types/models';
import { getWeekSessions } from '@/utils/calculations';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';

interface WeekCalendarProps {
  sessions: PlankSession[];
}

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function WeekCalendar({ sessions }: WeekCalendarProps) {
  const weekData = getWeekSessions(sessions);

  return (
    <View style={styles.container}>
      {DAYS.map((day, index) => (
        <View key={index} style={styles.dayContainer}>
          <View
            style={[styles.circle, weekData[index] && styles.completedCircle]}
          >
            {weekData[index] ? (
              <Text style={styles.checkmark}>✓</Text>
            ) : (
              <Text style={styles.dayText}>{day}</Text>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  dayContainer: {
    alignItems: 'center',
  },
  circle: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedCircle: {
    backgroundColor: Colors.success,
    borderColor: Colors.success,
  },
  dayText: {
    ...Fonts.body,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  checkmark: {
    fontSize: 20,
    color: Colors.background,
    fontWeight: '700',
  },
});

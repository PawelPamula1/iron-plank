// components/SessionList.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { PlankSession } from '@/types/models';
import { formatTime, formatRelativeDate } from '@/utils/formatting';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';

interface SessionListProps {
  sessions: PlankSession[];
  limit?: number;
}

export function SessionList({ sessions, limit }: SessionListProps) {
  const displaySessions = limit ? sessions.slice(-limit).reverse() : sessions.slice().reverse();

  if (sessions.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No sessions yet</Text>
      </View>
    );
  }

  const renderSession = ({ item }: { item: PlankSession }) => (
    <View style={styles.sessionItem}>
      <View style={styles.sessionInfo}>
        <Text style={styles.duration}>{formatTime(item.duration)}</Text>
        <Text style={styles.date}>{formatRelativeDate(item.date)}</Text>
      </View>
      <View style={styles.badges}>
        {item.goalMet && <Text style={styles.badge}>✓ Goal</Text>}
        {item.newRecord && <Text style={styles.recordBadge}>🏆 PR</Text>}
      </View>
    </View>
  );

  return (
    <FlatList
      data={displaySessions}
      renderItem={renderSession}
      keyExtractor={(item) => item.id}
      style={styles.list}
      scrollEnabled={!limit}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  sessionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
  },
  sessionInfo: {
    flex: 1,
  },
  duration: {
    ...Fonts.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  date: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
  badges: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  badge: {
    ...Fonts.caption,
    color: Colors.success,
    fontWeight: '600',
  },
  recordBadge: {
    ...Fonts.caption,
    color: Colors.accent,
    fontWeight: '600',
  },
  emptyContainer: {
    padding: Spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...Fonts.body,
    color: Colors.textSecondary,
  },
});

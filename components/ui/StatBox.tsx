// components/ui/StatBox.tsx
import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Colors, Fonts, Spacing } from '@/constants';

interface StatBoxProps {
  label: string;
  value: string | number;
  emoji?: string;
  style?: ViewStyle;
}

export function StatBox({ label, value, emoji, style }: StatBoxProps) {
  return (
    <View style={[styles.container, style]}>
      {emoji && <Text style={styles.emoji}>{emoji}</Text>}
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
  },
  emoji: {
    fontSize: 32,
    marginBottom: Spacing.sm,
  },
  value: {
    ...Fonts.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  label: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
});

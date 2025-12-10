// components/AdBanner.tsx
import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';

export function AdBanner() {
  useEffect(() => {
    console.log('[AdBanner] Banner ad would display here');
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>📢 Ad Banner Placeholder</Text>
        <Text style={styles.placeholderSubtext}>
          Configure AdMob to show real ads
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  placeholder: {
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
  },
  placeholderText: {
    ...Fonts.body,
    color: Colors.textSecondary,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  placeholderSubtext: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
});

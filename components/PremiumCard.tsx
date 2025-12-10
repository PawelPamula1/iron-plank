// components/PremiumCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Card } from './ui/Card';
import { Colors, Fonts, Spacing } from '@/constants';
import { PREMIUM_CONFIG } from '@/utils/constants';

export function PremiumCard() {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={() => router.push('/premium')} activeOpacity={0.8}>
      <Card style={styles.card} elevated>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="star" size={32} color={Colors.accent} />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.title}>Go Premium</Text>
            <Text style={styles.description}>
              Remove ads and support development
            </Text>
          </View>
          <View style={styles.priceContainer}>
            <Text style={styles.price}>{PREMIUM_CONFIG.PRICE}</Text>
            <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: Spacing.md,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    ...Fonts.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  description: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  price: {
    ...Fonts.bodyLarge,
    fontWeight: '600',
    color: Colors.primary,
  },
});

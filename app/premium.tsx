// app/premium.tsx
import { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { usePurchase } from '@/hooks/usePurchase';
import { Button } from '@/components/ui/Button';
import { TextButton } from '@/components/ui/TextButton';
import { Card } from '@/components/ui/Card';
import { FeatureRow } from '@/components/FeatureRow';
import { PREMIUM_CONFIG } from '@/utils/constants';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';

export default function PremiumScreen() {
  const router = useRouter();
  const { purchasePremium, restorePurchases, isPurchasing } = usePurchase();
  const [isRestoring, setIsRestoring] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const starAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Star pulse animation
    Animated.loop(
      Animated.sequence([
        Animated.timing(starAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(starAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  async function handlePurchase() {
    try {
      await purchasePremium();
      Alert.alert(
        'Success! 🎉',
        'Thank you for upgrading to Premium! All ads have been removed.',
        [
          {
            text: 'OK',
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Purchase Failed',
        'Unable to complete the purchase. Please try again.',
        [{ text: 'OK' }]
      );
    }
  }

  async function handleRestore() {
    setIsRestoring(true);
    try {
      await restorePurchases();
      Alert.alert(
        'Restore Complete',
        'Your purchases have been restored.',
        [{ text: 'OK' }]
      );
    } catch (error) {
      Alert.alert(
        'Restore Failed',
        'No previous purchases found.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsRestoring(false);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          {/* Close Button */}
          <View style={styles.closeContainer}>
            <TextButton
              title="← Back"
              onPress={() => router.back()}
              color={Colors.textSecondary}
            />
          </View>

          {/* Hero */}
          <View style={styles.hero}>
            <Animated.View
              style={{
                transform: [{ scale: starAnim }],
              }}
            >
              <View style={styles.iconContainer}>
                <Ionicons name="star" size={80} color={Colors.accent} />
              </View>
            </Animated.View>

            <View style={styles.accentBar} />
            <Text style={styles.title}>Go Premium</Text>
            <Text style={styles.subtitle}>
              Unlock the complete Iron Plank experience
            </Text>
          </View>

          {/* Price Card */}
          <Card style={styles.priceCard} elevated>
            <View style={styles.priceHeader}>
              <Text style={styles.priceLabel}>One-Time Payment</Text>
              <View style={styles.priceBadge}>
                <Text style={styles.priceBadgeText}>Best Value</Text>
              </View>
            </View>

            <Text style={styles.price}>{PREMIUM_CONFIG.PRICE}</Text>
            <Text style={styles.priceDescription}>
              Pay once, own forever. No subscriptions.
            </Text>

            <View style={styles.priceFeatures}>
              <View style={styles.priceFeature}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                <Text style={styles.priceFeatureText}>Lifetime access</Text>
              </View>
              <View style={styles.priceFeature}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                <Text style={styles.priceFeatureText}>All future updates</Text>
              </View>
              <View style={styles.priceFeature}>
                <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                <Text style={styles.priceFeatureText}>Support development</Text>
              </View>
            </View>
          </Card>

          {/* Features */}
          <Text style={styles.sectionTitle}>Premium Features</Text>
          <Card style={styles.featuresCard}>
            <FeatureRow
              icon="close-circle-outline"
              title="Ad-Free Experience"
              description="Remove all advertisements and enjoy distraction-free workouts"
            />

            <FeatureRow
              icon="heart-outline"
              title="Support Development"
              description="Help us build more features and keep the app updated"
            />

            <FeatureRow
              icon="shield-checkmark-outline"
              title="Priority Support"
              description="Get faster response times for any questions or issues"
            />

            <FeatureRow
              icon="rocket-outline"
              title="Early Access"
              description="Be the first to try new features before they're released"
            />
          </Card>

          {/* Guarantee */}
          <Card style={styles.guaranteeCard}>
            <Ionicons name="lock-closed" size={32} color={Colors.primary} />
            <Text style={styles.guaranteeTitle}>Secure Payment</Text>
            <Text style={styles.guaranteeText}>
              Processed through your app store. Safe, secure, and reliable.
            </Text>
          </Card>
        </Animated.View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.actions}>
        <Button
          title={`Upgrade for ${PREMIUM_CONFIG.PRICE}`}
          onPress={handlePurchase}
          size="large"
          loading={isPurchasing}
          style={styles.purchaseButton}
        />

        <TextButton
          title="Restore Purchase"
          onPress={handleRestore}
          color={Colors.textSecondary}
          style={styles.restoreButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  closeContainer: {
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  hero: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  iconContainer: {
    width: 160,
    height: 160,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: Colors.accent,
    marginBottom: Spacing.lg,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  accentBar: {
    width: 60,
    height: 6,
    backgroundColor: Colors.primary,
    marginBottom: Spacing.md,
    borderRadius: 3,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -1,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  priceCard: {
    backgroundColor: Colors.surface,
    borderWidth: 3,
    borderColor: Colors.accent,
    marginBottom: Spacing.lg,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  priceLabel: {
    ...Fonts.body,
    color: Colors.textSecondary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  priceBadge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  priceBadgeText: {
    ...Fonts.caption,
    color: Colors.background,
    fontWeight: '700',
  },
  price: {
    fontSize: 56,
    fontWeight: '900',
    color: Colors.accent,
    letterSpacing: -2,
    marginBottom: Spacing.xs,
  },
  priceDescription: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  priceFeatures: {
    gap: Spacing.sm,
  },
  priceFeature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  priceFeatureText: {
    ...Fonts.body,
    color: Colors.textPrimary,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    letterSpacing: -0.5,
  },
  featuresCard: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.lg,
  },
  guaranteeCard: {
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  guaranteeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  guaranteeText: {
    ...Fonts.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  actions: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  purchaseButton: {
    width: '100%',
  },
  restoreButton: {
    alignSelf: 'center',
  },
});

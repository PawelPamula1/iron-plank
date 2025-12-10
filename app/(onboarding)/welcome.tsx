// app/(onboarding)/welcome.tsx
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { Pagination } from '@/components/Pagination';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        {/* Hero Section */}
        <Animated.View
          style={[
            styles.hero,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Geometric Icon */}
          <View style={styles.iconContainer}>
            <View style={styles.iconBg}>
              <Ionicons name="fitness" size={80} color={Colors.primary} />
            </View>
          </View>

          <View style={styles.accentBar} />

          <Text style={styles.title}>IRON PLANK</Text>
          <Text style={styles.tagline}>FORGE YOUR CORE</Text>

          <Text style={styles.description}>
            Build unbreakable strength through progressive daily plank
            challenges. Just 5 seconds more each day.
          </Text>
        </Animated.View>

        {/* Features Grid */}
        <Animated.View
          style={[
            styles.features,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <View style={styles.featureRow}>
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>🔥</Text>
              </View>
              <Text style={styles.featureText}>Daily Challenges</Text>
            </View>

            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>📈</Text>
              </View>
              <Text style={styles.featureText}>Track Progress</Text>
            </View>
          </View>

          <View style={styles.featureRow}>
            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>⚡</Text>
              </View>
              <Text style={styles.featureText}>Build Streaks</Text>
            </View>

            <View style={styles.feature}>
              <View style={styles.featureIcon}>
                <Text style={styles.featureEmoji}>🏆</Text>
              </View>
              <Text style={styles.featureText}>Beat Records</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* Bottom Actions */}
      <View style={styles.footer}>
        <Pagination total={3} current={0} />

        <Button
          title="Get Started →"
          onPress={() => router.push('/(onboarding)/how-it-works')}
          size="large"
          style={styles.button}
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
  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing['2xl'],
  },
  hero: {
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  iconContainer: {
    marginBottom: Spacing.xl,
  },
  iconBg: {
    width: 160,
    height: 160,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  accentBar: {
    width: 60,
    height: 6,
    backgroundColor: Colors.primary,
    marginBottom: Spacing.lg,
    borderRadius: 3,
  },
  title: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -2,
    marginBottom: Spacing.xs,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
    letterSpacing: 3,
    textTransform: 'uppercase',
    marginBottom: Spacing.lg,
  },
  description: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
    maxWidth: 320,
  },
  features: {
    gap: Spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  feature: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.border,
  },
  featureIcon: {
    marginBottom: Spacing.sm,
  },
  featureEmoji: {
    fontSize: 32,
  },
  featureText: {
    ...Fonts.body,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.xl,
  },
  button: {
    width: '100%',
  },
});

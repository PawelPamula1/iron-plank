// app/(onboarding)/ready.tsx
import { View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Button } from '@/components/ui/Button';
import { TextButton } from '@/components/ui/TextButton';
import { Pagination } from '@/components/Pagination';
import { STORAGE_KEYS } from '@/types/models';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';
import { Ionicons } from '@expo/vector-icons';

export default function ReadyScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();

    // Pulse animation for CTA
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  async function handleStart() {
    try {
      // Mark onboarding as complete
      await AsyncStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETE, 'true');
      router.replace('/initial-test');
    } catch (error) {
      console.error('Error completing onboarding:', error);
    }
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.content}>
        <Animated.View
          style={[
            styles.hero,
            {
              opacity: fadeAnim,
              transform: [{ scale: scaleAnim }],
            },
          ]}
        >
          {/* Power Icon */}
          <View style={styles.iconContainer}>
            <Animated.View
              style={{
                transform: [{ scale: pulseAnim }],
              }}
            >
              <View style={styles.iconBg}>
                <Ionicons name="flash" size={100} color={Colors.primary} />
              </View>
            </Animated.View>
          </View>

          <View style={styles.accentBar} />

          <Text style={styles.title}>Ready to Begin?</Text>
          <Text style={styles.subtitle}>
            Time to discover your baseline strength
          </Text>

          <Text style={styles.description}>
            We'll start with a simple test to measure how long you can hold a
            plank. This becomes your starting point. No pressure - everyone
            starts somewhere.
          </Text>

          {/* Info Cards */}
          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
              <Text style={styles.infoText}>Takes just 2 minutes</Text>
            </View>

            <View style={styles.infoCard}>
              <Ionicons name="people" size={24} color={Colors.primary} />
              <Text style={styles.infoText}>Join thousands building strength</Text>
            </View>

            <View style={styles.infoCard}>
              <Ionicons name="trophy" size={24} color={Colors.accent} />
              <Text style={styles.infoText}>Track every achievement</Text>
            </View>
          </View>
        </Animated.View>
      </View>

      {/* Bottom Actions */}
      <View style={styles.footer}>
        <Pagination total={3} current={2} />

        <View style={styles.actions}>
          <TextButton
            title="← Back"
            onPress={() => router.back()}
            color={Colors.textSecondary}
          />
          <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
            <Button
              title="Start Test 🔥"
              onPress={handleStart}
              size="large"
            />
          </Animated.View>
        </View>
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
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  hero: {
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: Spacing.xl,
  },
  iconBg: {
    width: 180,
    height: 180,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: Colors.primary,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,
  },
  accentBar: {
    width: 60,
    height: 6,
    backgroundColor: Colors.primary,
    marginBottom: Spacing.lg,
    borderRadius: 3,
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -1,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  description: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 26,
    maxWidth: 340,
    marginBottom: Spacing.xl,
  },
  infoCards: {
    width: '100%',
    gap: Spacing.sm,
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  infoText: {
    ...Fonts.bodyLarge,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    gap: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.lg,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

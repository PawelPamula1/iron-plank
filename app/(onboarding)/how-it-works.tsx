// app/(onboarding)/how-it-works.tsx
import { View, Text, StyleSheet, Animated, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/Button';
import { TextButton } from '@/components/ui/TextButton';
import { Pagination } from '@/components/Pagination';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';
import { Ionicons } from '@expo/vector-icons';

export default function HowItWorksScreen() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const steps = [
    {
      number: '01',
      icon: 'timer-outline' as const,
      title: 'Test Your Baseline',
      description: 'Start with an initial plank to set your personal baseline time.',
    },
    {
      number: '02',
      icon: 'trending-up-outline' as const,
      title: 'Progressive Challenge',
      description: 'Each day, your goal increases by just 5 seconds. Small steps, big gains.',
    },
    {
      number: '03',
      icon: 'flame-outline' as const,
      title: 'Build Your Streak',
      description: 'Complete daily challenges to build an unstoppable streak.',
    },
    {
      number: '04',
      icon: 'trophy-outline' as const,
      title: 'Forge Your Core',
      description: 'Watch your strength grow as you beat personal records.',
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={{ opacity: fadeAnim }}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.accentBar} />
            <Text style={styles.title}>How It Works</Text>
            <Text style={styles.subtitle}>
              Four simple steps to unstoppable core strength
            </Text>
          </View>

          {/* Steps */}
          <View style={styles.steps}>
            {steps.map((step, index) => (
              <View key={step.number} style={styles.step}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{step.number}</Text>
                </View>

                <View style={styles.stepContent}>
                  <View style={styles.stepIcon}>
                    <Ionicons name={step.icon} size={32} color={Colors.primary} />
                  </View>

                  <Text style={styles.stepTitle}>{step.title}</Text>
                  <Text style={styles.stepDescription}>{step.description}</Text>
                </View>

                {index < steps.length - 1 && <View style={styles.connector} />}
              </View>
            ))}
          </View>
        </Animated.View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.footer}>
        <Pagination total={3} current={1} />

        <View style={styles.actions}>
          <TextButton
            title="← Back"
            onPress={() => router.back()}
            color={Colors.textSecondary}
          />
          <Button
            title="Next →"
            onPress={() => router.push('/(onboarding)/ready')}
            size="large"
          />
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  accentBar: {
    width: 60,
    height: 6,
    backgroundColor: Colors.primary,
    marginBottom: Spacing.lg,
    borderRadius: 3,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -1,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  steps: {
    gap: Spacing.xs,
  },
  step: {
    position: 'relative',
  },
  stepNumber: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  stepNumberText: {
    fontSize: 18,
    fontWeight: '900',
    color: Colors.background,
  },
  stepContent: {
    marginLeft: 64,
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  stepIcon: {
    marginBottom: Spacing.sm,
  },
  stepTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  stepDescription: {
    ...Fonts.body,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
  connector: {
    position: 'absolute',
    left: 23,
    top: 56,
    bottom: -8,
    width: 3,
    backgroundColor: Colors.border,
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

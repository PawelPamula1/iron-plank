// app/initial-test.tsx
import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTimer } from '@/hooks/useTimer';
import { useFeedback } from '@/hooks/useFeedback';
import { useAppStore } from '@/store/appStore';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { formatTime } from '@/utils/formatting';
import { UserData } from '@/types/models';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';

export default function InitialTestScreen() {
  const router = useRouter();
  const { elapsedTime, isRunning, start, pause } = useTimer();
  const { playHaptic, playSound } = useFeedback();
  const { updateUser } = useAppStore();

  const [hasStarted, setHasStarted] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);
  const pulseAnim = new Animated.Value(1);

  useEffect(() => {
    if (!hasStarted) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.08,
            duration: 1200,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1200,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [hasStarted]);

  // Haptic every 10 seconds
  useEffect(() => {
    if (isRunning && elapsedTime > 0 && elapsedTime % 10 === 0) {
      playHaptic('light');
    }
  }, [elapsedTime, isRunning]);

  async function handleComplete() {
    if (elapsedTime < 10) {
      return; // Minimum 10 seconds
    }

    setIsCompleting(true);
    pause();
    playSound('complete');
    playHaptic('success');

    const userData: UserData = {
      initialTime: elapsedTime,
      currentGoal: elapsedTime + 5,
      personalBest: elapsedTime,
      streak: 0,
      totalSessions: 0,
      lastSessionDate: '',
      isPremium: false,
      createdAt: new Date().toISOString(),
    };

    await updateUser(userData);

    setTimeout(() => {
      router.replace('/(tabs)/home');
    }, 1000);
  }

  function handleStart() {
    setHasStarted(true);
    start();
    playSound('start');
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.accentBar} />
        <Text style={styles.title}>Baseline Test</Text>
        <Text style={styles.subtitle}>
          Hold a plank as long as you can
        </Text>
      </View>

      {/* Timer Display */}
      <View style={styles.timerContainer}>
        <Animated.View
          style={{
            transform: [{ scale: !hasStarted ? pulseAnim : 1 }],
          }}
        >
          <Text style={styles.timer}>{formatTime(elapsedTime)}</Text>
        </Animated.View>

        {elapsedTime >= 30 && (
          <View style={styles.badge}>
            <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
            <Text style={styles.badgeText}>Great work!</Text>
          </View>
        )}

        <ProgressRing
          progress={Math.min(elapsedTime / 60, 1)}
          size={240}
          strokeWidth={16}
          color={Colors.primary}
        />
      </View>

      {/* Instructions */}
      {!hasStarted && (
        <View style={styles.instructions}>
          <View style={styles.instructionCard}>
            <Ionicons name="body" size={32} color={Colors.primary} />
            <Text style={styles.instructionText}>
              Get into plank position: forearms and toes on ground, body straight
            </Text>
          </View>

          <View style={styles.instructionCard}>
            <Ionicons name="timer" size={32} color={Colors.primary} />
            <Text style={styles.instructionText}>
              Press Start and hold as long as you can with good form
            </Text>
          </View>

          <View style={styles.instructionCard}>
            <Ionicons name="hand-left" size={32} color={Colors.primary} />
            <Text style={styles.instructionText}>
              Tap "I'm Done" when you can't hold anymore
            </Text>
          </View>
        </View>
      )}

      {isRunning && (
        <View style={styles.hint}>
          <Text style={styles.hintText}>💪 Keep that core tight!</Text>
        </View>
      )}

      {/* Controls */}
      <View style={styles.controls}>
        {!hasStarted ? (
          <Button
            title="Start Timer 🔥"
            onPress={handleStart}
            size="large"
            style={styles.button}
          />
        ) : isRunning ? (
          <>
            <Button
              title="I'm Done"
              onPress={handleComplete}
              variant="primary"
              size="large"
              disabled={elapsedTime < 10 || isCompleting}
              loading={isCompleting}
              style={styles.button}
            />
            {elapsedTime < 10 && (
              <Text style={styles.minText}>
                Hold for at least 10 seconds
              </Text>
            )}
          </>
        ) : (
          <Button
            title="Complete Test"
            onPress={handleComplete}
            size="large"
            loading={isCompleting}
            style={styles.button}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  accentBar: {
    width: 60,
    height: 6,
    backgroundColor: Colors.primary,
    marginBottom: Spacing.md,
    borderRadius: 3,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -1,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  timer: {
    fontSize: 80,
    fontWeight: '900',
    fontFamily: 'monospace',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    letterSpacing: -3,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
    borderWidth: 2,
    borderColor: Colors.success,
  },
  badgeText: {
    ...Fonts.body,
    fontWeight: '600',
    color: Colors.success,
  },
  instructions: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  instructionText: {
    ...Fonts.body,
    color: Colors.textPrimary,
    flex: 1,
    lineHeight: 20,
  },
  hint: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
    alignItems: 'center',
  },
  hintText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
  controls: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
    gap: Spacing.sm,
  },
  button: {
    width: '100%',
  },
  minText: {
    ...Fonts.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});

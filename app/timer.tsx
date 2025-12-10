// app/timer.tsx
import { useState, useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Vibration } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTimer } from '@/hooks/useTimer';
import { useFeedback } from '@/hooks/useFeedback';
import { useAppStore } from '@/store/appStore';
import { Button } from '@/components/ui/Button';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { formatTime } from '@/utils/formatting';
import { generateId, getISODate } from '@/utils/calculations';
import { Colors, Fonts, Spacing } from '@/constants';
import { PlankSession } from '@/types/models';

export default function TimerScreen() {
  const router = useRouter();
  const { user, saveSession } = useAppStore();
  const { elapsedTime, isRunning, start, pause } = useTimer();
  const { playHaptic, playSound } = useFeedback();

  const [hasPlayedGoalSound, setHasPlayedGoalSound] = useState(false);
  const [isCompleting, setIsCompleting] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Pulse animation when not running
    if (!isRunning && !hasPlayedGoalSound) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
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
  }, [isRunning]);

  if (!user) {
    router.back();
    return null;
  }

  const progress = Math.min(elapsedTime / user.currentGoal, 1);
  const hitGoal = elapsedTime >= user.currentGoal;
  const newRecord = elapsedTime > user.personalBest;

  // Determine timer color based on state
  const timerColor = newRecord
    ? Colors.timerRecord
    : hitGoal
    ? Colors.timerGoal
    : Colors.timerNormal;

  // Haptic feedback every 10 seconds
  useEffect(() => {
    if (isRunning && elapsedTime > 0 && elapsedTime % 10 === 0) {
      playHaptic('light');
    }
  }, [elapsedTime, isRunning]);

  // Play celebration when goal is reached
  useEffect(() => {
    if (hitGoal && !hasPlayedGoalSound) {
      playSound('complete');
      playHaptic('success');
      setHasPlayedGoalSound(true);

      // Glow animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ).start();
    }
  }, [hitGoal, hasPlayedGoalSound]);

  async function handleComplete() {
    if (elapsedTime === 0) return;

    setIsCompleting(true);
    pause();

    const session: PlankSession = {
      id: generateId(),
      date: getISODate(),
      duration: elapsedTime,
      goal: user.currentGoal,
      goalMet: elapsedTime >= user.currentGoal,
      newRecord: elapsedTime > user.personalBest,
      timestamp: new Date().toISOString(),
    };

    await saveSession(session);

    setTimeout(() => {
      router.replace({
        pathname: '/completion',
        params: {
          duration: elapsedTime,
          goal: user.currentGoal,
          goalMet: session.goalMet ? '1' : '0',
          newRecord: session.newRecord ? '1' : '0',
        },
      });
    }, 300);
  }

  function handleStart() {
    start();
    playSound('start');
    playHaptic('medium');
  }

  const glowColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['rgba(16, 185, 129, 0)', 'rgba(16, 185, 129, 0.3)'],
  });

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Close button */}
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => router.back()}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="close" size={32} color={Colors.textPrimary} />
      </TouchableOpacity>

      {/* Timer display */}
      <View style={styles.timerContainer}>
        <Animated.View
          style={[
            styles.timerGlow,
            {
              backgroundColor: glowColor,
              opacity: glowAnim,
            },
          ]}
        />

        <Animated.View
          style={{
            transform: [{ scale: !isRunning ? pulseAnim : 1 }],
            alignItems: 'center',
          }}
        >
          <Text style={[styles.timer, { color: timerColor }]}>
            {formatTime(elapsedTime)}
          </Text>
        </Animated.View>

        <View style={styles.goalInfo}>
          <Text style={styles.goalLabel}>Goal</Text>
          <Text style={styles.goalValue}>{formatTime(user.currentGoal)}</Text>
        </View>

        {/* Status Badges */}
        <View style={styles.badges}>
          {hitGoal && (
            <View style={styles.successBadge}>
              <Ionicons name="checkmark-circle" size={24} color={Colors.success} />
              <Text style={styles.successText}>Goal Reached!</Text>
            </View>
          )}

          {newRecord && (
            <View style={styles.recordBadge}>
              <Ionicons name="trophy" size={24} color={Colors.accent} />
              <Text style={styles.recordText}>New Record!</Text>
            </View>
          )}
        </View>

        {/* Progress Ring */}
        <View style={styles.progressContainer}>
          <ProgressRing
            progress={progress}
            size={280}
            strokeWidth={14}
            color={timerColor}
          />
        </View>

        {/* Motivational Text */}
        {isRunning && (
          <View style={styles.motivationContainer}>
            {elapsedTime < 20 ? (
              <Text style={styles.motivationText}>💪 Stay strong!</Text>
            ) : elapsedTime < user.currentGoal ? (
              <Text style={styles.motivationText}>🔥 Keep pushing!</Text>
            ) : newRecord ? (
              <Text style={styles.motivationText}>🏆 Crushing it!</Text>
            ) : (
              <Text style={styles.motivationText}>✨ Amazing work!</Text>
            )}
          </View>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        {!isRunning && elapsedTime === 0 ? (
          <Button
            title="Start Plank 🔥"
            onPress={handleStart}
            size="large"
            style={styles.button}
          />
        ) : (
          <View style={styles.activeControls}>
            {isRunning && (
              <Button
                title="Pause"
                onPress={pause}
                variant="secondary"
                size="large"
                style={styles.pauseButton}
              />
            )}

            <Button
              title="I'm Done"
              onPress={handleComplete}
              variant={hitGoal ? 'success' : 'primary'}
              size="large"
              loading={isCompleting}
              style={styles.button}
            />

            {!isRunning && elapsedTime > 0 && !isCompleting && (
              <Button
                title="Resume"
                onPress={() => start()}
                variant="secondary"
                size="large"
                style={styles.pauseButton}
              />
            )}
          </View>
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
  closeButton: {
    position: 'absolute',
    top: 60,
    right: Spacing.lg,
    zIndex: 10,
    padding: Spacing.sm,
    borderRadius: 100,
    backgroundColor: Colors.surface,
  },
  timerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  timerGlow: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 160,
  },
  timer: {
    fontSize: 88,
    fontWeight: '900',
    fontFamily: 'monospace',
    letterSpacing: -4,
    marginBottom: Spacing.md,
  },
  goalInfo: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  goalLabel: {
    ...Fonts.caption,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: Spacing.xs,
  },
  goalValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textSecondary,
    fontFamily: 'monospace',
  },
  badges: {
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
    minHeight: 80,
  },
  successBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.success,
  },
  successText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.success,
  },
  recordBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: 100,
    borderWidth: 2,
    borderColor: Colors.accent,
  },
  recordText: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.accent,
  },
  progressContainer: {
    marginBottom: Spacing.lg,
  },
  motivationContainer: {
    marginTop: Spacing.md,
  },
  motivationText: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.primary,
  },
  controls: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  activeControls: {
    gap: Spacing.md,
  },
  button: {
    width: '100%',
  },
  pauseButton: {
    width: '100%',
  },
});

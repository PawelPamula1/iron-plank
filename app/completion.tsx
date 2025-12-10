// app/completion.tsx
import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { formatTime } from '@/utils/formatting';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';

const { width } = Dimensions.get('window');

export default function CompletionScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const duration = parseInt(params.duration as string);
  const goal = parseInt(params.goal as string);
  const goalMet = params.goalMet === '1';
  const newRecord = params.newRecord === '1';

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const confettiAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(confettiAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const getMessage = () => {
    if (newRecord) return 'New Personal Record!';
    if (goalMet) return 'Goal Crushed!';
    return 'Great Effort!';
  };

  const getEmoji = () => {
    if (newRecord) return '🏆';
    if (goalMet) return '🔥';
    return '💪';
  };

  const getEncouragement = () => {
    if (newRecord) return 'You\'re stronger than ever!';
    if (goalMet) return 'Tomorrow\'s goal: +5 seconds';
    return 'Every second counts. Keep going!';
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <View style={[
            styles.iconBg,
            goalMet && styles.iconBgSuccess,
            newRecord && styles.iconBgRecord,
          ]}>
            <Text style={styles.iconEmoji}>{getEmoji()}</Text>
          </View>
        </View>

        {/* Message */}
        <View style={styles.accentBar} />
        <Text style={styles.title}>{getMessage()}</Text>
        <Text style={styles.encouragement}>{getEncouragement()}</Text>

        {/* Time Display */}
        <Card style={styles.timeCard} elevated>
          <Text style={styles.timeLabel}>You held for</Text>
          <Text style={[
            styles.time,
            goalMet && { color: Colors.success },
            newRecord && { color: Colors.accent },
          ]}>
            {formatTime(duration)}
          </Text>

          {goalMet && (
            <View style={styles.comparison}>
              <Ionicons name="trending-up" size={20} color={Colors.success} />
              <Text style={styles.comparisonText}>
                Beat goal by {formatTime(duration - goal)}
              </Text>
            </View>
          )}

          {!goalMet && duration > 0 && (
            <View style={styles.comparison}>
              <Ionicons name="flag" size={20} color={Colors.primary} />
              <Text style={styles.comparisonTextSecondary}>
                Goal was {formatTime(goal)}
              </Text>
            </View>
          )}
        </Card>

        {/* Stats Grid */}
        <View style={styles.statsGrid}>
          {goalMet && (
            <Card style={styles.statCard}>
              <Ionicons name="checkmark-circle" size={32} color={Colors.success} />
              <Text style={styles.statLabel}>Goal Met</Text>
            </Card>
          )}

          {newRecord && (
            <Card style={styles.statCard}>
              <Ionicons name="trophy" size={32} color={Colors.accent} />
              <Text style={styles.statLabel}>New PR</Text>
            </Card>
          )}

          {!goalMet && !newRecord && (
            <Card style={styles.statCard}>
              <Ionicons name="flame" size={32} color={Colors.primary} />
              <Text style={styles.statLabel}>Keep Going</Text>
            </Card>
          )}
        </View>

        {/* Motivational Quote */}
        <Card style={styles.quoteCard}>
          <Text style={styles.quote}>
            "{goalMet
              ? 'Strength doesn\'t come from what you can do. It comes from pushing through what you thought you couldn\'t.'
              : 'The only way to do great work is to love what you do. Keep showing up.'
            }"
          </Text>
        </Card>
      </Animated.View>

      {/* Actions */}
      <View style={styles.actions}>
        <Button
          title="Back to Home"
          onPress={() => router.replace('/(tabs)/home')}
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
    alignItems: 'center',
  },
  iconContainer: {
    marginBottom: Spacing.xl,
  },
  iconBg: {
    width: 160,
    height: 160,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: Colors.primary,
  },
  iconBgSuccess: {
    borderColor: Colors.success,
  },
  iconBgRecord: {
    borderColor: Colors.accent,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 12,
  },
  iconEmoji: {
    fontSize: 80,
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
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  encouragement: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },
  timeCard: {
    width: '100%',
    alignItems: 'center',
    padding: Spacing.xl,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
    marginBottom: Spacing.lg,
  },
  timeLabel: {
    ...Fonts.caption,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: Spacing.sm,
  },
  time: {
    fontSize: 64,
    fontWeight: '900',
    color: Colors.primary,
    fontFamily: 'monospace',
    letterSpacing: -3,
    marginBottom: Spacing.md,
  },
  comparison: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  comparisonText: {
    ...Fonts.bodyLarge,
    color: Colors.success,
    fontWeight: '600',
  },
  comparisonTextSecondary: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  statsGrid: {
    width: '100%',
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  statLabel: {
    ...Fonts.body,
    color: Colors.textPrimary,
    fontWeight: '600',
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  quoteCard: {
    width: '100%',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  quote: {
    ...Fonts.body,
    color: Colors.textSecondary,
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 22,
  },
  actions: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  button: {
    width: '100%',
  },
});

// app/(tabs)/home.tsx
import { ScrollView, View, Text, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { WeekCalendar } from '@/components/WeekCalendar';
import { AdBanner } from '@/components/AdBanner';
import { PremiumCard } from '@/components/PremiumCard';
import { formatTime } from '@/utils/formatting';
import { wasCompletedToday } from '@/utils/calculations';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  const router = useRouter();
  const { user, sessions } = useAppStore();
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (!todayCompleted) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }
  }, [user]);

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Ionicons name="fitness" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyText}>Loading your journey...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const todayCompleted = wasCompletedToday(sessions);
  const isPremium = user.isPremium;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={{ opacity: fadeAnim }}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>IRON PLANK</Text>
            <Text style={styles.subheading}>
              {todayCompleted ? '✓ Completed Today' : 'Today\'s Challenge'}
            </Text>
          </View>
          <View style={styles.accentSquare} />
        </View>

        {/* Stats Card */}
        <Card style={styles.statsCard} elevated>
          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <View style={styles.statIcon}>
                <Text style={styles.statEmoji}>🔥</Text>
              </View>
              <Text style={styles.statValue}>{user.streak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.stat}>
              <View style={styles.statIcon}>
                <Ionicons name="target" size={24} color={Colors.primary} />
              </View>
              <Text style={styles.statValue}>
                {formatTime(user.currentGoal)}
              </Text>
              <Text style={styles.statLabel}>Goal</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.stat}>
              <View style={styles.statIcon}>
                <Ionicons name="trophy" size={24} color={Colors.accent} />
              </View>
              <Text style={styles.statValue}>
                {formatTime(user.personalBest)}
              </Text>
              <Text style={styles.statLabel}>Best</Text>
            </View>
          </View>
        </Card>

        {/* Today's Challenge */}
        <Text style={styles.sectionTitle}>
          {todayCompleted ? 'Challenge Complete!' : 'Today\'s Challenge'}
        </Text>

        <TouchableOpacity
          onPress={() => !todayCompleted && router.push('/timer')}
          activeOpacity={todayCompleted ? 1 : 0.8}
          disabled={todayCompleted}
        >
          <Card style={[
            styles.challengeCard,
            todayCompleted && styles.challengeCardComplete
          ]}>
            <Animated.View
              style={{
                transform: [{ scale: todayCompleted ? 1 : pulseAnim }],
                alignItems: 'center',
                width: '100%',
              }}
            >
              {todayCompleted ? (
                <Ionicons name="checkmark-circle" size={64} color={Colors.success} />
              ) : (
                <View style={styles.goalBadge}>
                  <Ionicons name="flame" size={32} color={Colors.primary} />
                </View>
              )}

              <Text style={styles.challengeTime}>
                {formatTime(user.currentGoal)}
              </Text>

              {!todayCompleted && (
                <Text style={styles.challengeHint}>
                  +5 seconds from yesterday
                </Text>
              )}

              <Button
                title={todayCompleted ? '✓ Completed' : 'Start Plank →'}
                onPress={() => router.push('/timer')}
                disabled={todayCompleted}
                variant={todayCompleted ? 'success' : 'primary'}
                size="large"
                style={styles.challengeButton}
              />
            </Animated.View>
          </Card>
        </TouchableOpacity>

        {/* Weekly Calendar */}
        <Text style={styles.sectionTitle}>This Week</Text>
        <WeekCalendar sessions={sessions} />

        {/* Quick Stats */}
        <View style={styles.quickStats}>
          <View style={styles.quickStat}>
            <Ionicons name="calendar" size={20} color={Colors.primary} />
            <Text style={styles.quickStatText}>
              {user.totalSessions} total sessions
            </Text>
          </View>

          {user.streak > 0 && (
            <View style={styles.quickStat}>
              <Ionicons name="flame" size={20} color={Colors.accent} />
              <Text style={styles.quickStatText}>
                {user.streak > 1 ? `${user.streak} days strong!` : 'Start your streak!'}
              </Text>
            </View>
          )}
        </View>

        {/* Premium Card (free users only) */}
        {!isPremium && <PremiumCard />}

        {/* Bottom spacing for ad */}
        <View style={{ height: Spacing.xl }} />
      </Animated.ScrollView>

      {/* Banner Ad (free users only) */}
      {!isPremium && <AdBanner />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: Spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  subheading: {
    ...Fonts.body,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginTop: Spacing.xs,
  },
  accentSquare: {
    width: 48,
    height: 48,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
  },
  statsCard: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.xl,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statIcon: {
    marginBottom: Spacing.sm,
  },
  statEmoji: {
    fontSize: 32,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  statLabel: {
    ...Fonts.caption,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    fontWeight: '500',
  },
  divider: {
    width: 2,
    height: 50,
    backgroundColor: Colors.border,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    letterSpacing: -0.5,
  },
  challengeCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    marginBottom: Spacing.xl,
    backgroundColor: Colors.background,
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  challengeCardComplete: {
    borderColor: Colors.success,
    backgroundColor: Colors.surface,
  },
  goalBadge: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: Colors.primary,
    marginBottom: Spacing.md,
  },
  challengeTime: {
    fontSize: 56,
    fontWeight: '900',
    color: Colors.primary,
    fontFamily: 'monospace',
    marginBottom: Spacing.xs,
    letterSpacing: -2,
  },
  challengeHint: {
    ...Fonts.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.lg,
  },
  challengeButton: {
    width: '100%',
  },
  quickStats: {
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  quickStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  quickStatText: {
    ...Fonts.body,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.lg,
  },
  emptyText: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
  },
});

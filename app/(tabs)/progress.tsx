// app/(tabs)/progress.tsx
import { ScrollView, View, Text, StyleSheet, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';
import { Card } from '@/components/ui/Card';
import { ProgressChart } from '@/components/ProgressChart';
import { SessionList } from '@/components/SessionList';
import { formatTime } from '@/utils/formatting';
import { calculateStats } from '@/utils/calculations';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';
import { Ionicons } from '@expo/vector-icons';

export default function ProgressScreen() {
  const { user, sessions } = useAppStore();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Ionicons name="bar-chart" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyText}>Loading progress...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const stats = calculateStats(sessions);
  const improvement = user.personalBest > user.initialTime
    ? Math.round(((user.personalBest - user.initialTime) / user.initialTime) * 100)
    : 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.ScrollView
        style={{ opacity: fadeAnim }}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.accentBar} />
          <Text style={styles.title}>Your Progress</Text>
          <Text style={styles.subtitle}>Track your strength journey</Text>
        </View>

        {/* Overall Stats */}
        <Card style={styles.overallCard} elevated>
          <Text style={styles.cardTitle}>Overall Performance</Text>

          <View style={styles.overallStats}>
            <View style={styles.overallStat}>
              <Text style={styles.overallValue}>{stats.total}</Text>
              <Text style={styles.overallLabel}>Sessions</Text>
            </View>

            <View style={styles.overallStat}>
              <Text style={styles.overallValue}>
                {formatTime(stats.average)}
              </Text>
              <Text style={styles.overallLabel}>Average</Text>
            </View>

            <View style={styles.overallStat}>
              <Text style={styles.overallValue}>+{improvement}%</Text>
              <Text style={styles.overallLabel}>Improvement</Text>
            </View>
          </View>
        </Card>

        {/* Personal Bests */}
        <Text style={styles.sectionTitle}>Personal Records</Text>
        <View style={styles.recordsGrid}>
          <Card style={styles.recordCard}>
            <View style={styles.recordIcon}>
              <Ionicons name="trophy" size={32} color={Colors.accent} />
            </View>
            <Text style={styles.recordValue}>
              {formatTime(user.personalBest)}
            </Text>
            <Text style={styles.recordLabel}>All-Time Best</Text>
          </Card>

          <Card style={styles.recordCard}>
            <View style={styles.recordIcon}>
              <Ionicons name="flag" size={32} color={Colors.primary} />
            </View>
            <Text style={styles.recordValue}>
              {formatTime(user.initialTime)}
            </Text>
            <Text style={styles.recordLabel}>Starting Time</Text>
          </Card>
        </View>

        {/* Progress Chart */}
        <Text style={styles.sectionTitle}>Recent Progress</Text>
        <ProgressChart sessions={sessions} />

        {/* Session History */}
        <Text style={styles.sectionTitle}>Recent Sessions</Text>
        {sessions.length > 0 ? (
          <SessionList sessions={sessions} limit={10} />
        ) : (
          <Card style={styles.emptyCard}>
            <Ionicons name="calendar-outline" size={48} color={Colors.textSecondary} />
            <Text style={styles.emptyCardText}>
              No sessions yet. Complete your first plank!
            </Text>
          </Card>
        )}

        <View style={{ height: Spacing.xl }} />
      </Animated.ScrollView>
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
    alignItems: 'center',
    marginBottom: Spacing.xl,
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
  overallCard: {
    backgroundColor: Colors.surface,
    marginBottom: Spacing.xl,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.lg,
  },
  overallStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  overallStat: {
    alignItems: 'center',
  },
  overallValue: {
    fontSize: 32,
    fontWeight: '900',
    color: Colors.primary,
    letterSpacing: -1,
    marginBottom: Spacing.xs,
  },
  overallLabel: {
    ...Fonts.caption,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    letterSpacing: -0.5,
  },
  recordsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  recordCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.border,
  },
  recordIcon: {
    marginBottom: Spacing.sm,
  },
  recordValue: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.textPrimary,
    fontFamily: 'monospace',
    marginBottom: Spacing.xs,
  },
  recordLabel: {
    ...Fonts.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  emptyCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    gap: Spacing.md,
  },
  emptyCardText: {
    ...Fonts.body,
    color: Colors.textSecondary,
    textAlign: 'center',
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

// app/(tabs)/settings.tsx
import { ScrollView, View, Text, StyleSheet, Alert, Animated } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/appStore';
import { useNotifications } from '@/hooks/useNotifications';
import { Card } from '@/components/ui/Card';
import { SettingRow } from '@/components/ui/SettingRow';
import { TextButton } from '@/components/ui/TextButton';
import { Button } from '@/components/ui/Button';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, settings, updateSettings, resetData } = useAppStore();
  const { enableNotifications, disableNotifications } = useNotifications();
  const [isResetting, setIsResetting] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  async function handleNotificationToggle(value: boolean) {
    if (value) {
      const success = await enableNotifications();
      if (!success) {
        Alert.alert(
          'Permission Required',
          'Please enable notifications in your device settings to receive daily reminders.'
        );
      }
    } else {
      await disableNotifications();
    }
  }

  function handleReset() {
    Alert.alert(
      'Reset All Data',
      'This will delete all your progress, sessions, and settings. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: async () => {
            setIsResetting(true);
            await resetData();
            router.replace('/');
          },
        },
      ]
    );
  }

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyState}>
          <Ionicons name="settings" size={64} color={Colors.textSecondary} />
          <Text style={styles.emptyText}>Loading settings...</Text>
        </View>
      </SafeAreaView>
    );
  }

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
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Customize your experience</Text>
        </View>

        {/* Premium Status */}
        {!user.isPremium ? (
          <Card style={styles.premiumCard} elevated>
            <View style={styles.premiumContent}>
              <View style={styles.premiumIcon}>
                <Ionicons name="star" size={32} color={Colors.accent} />
              </View>
              <View style={styles.premiumText}>
                <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
                <Text style={styles.premiumDescription}>
                  Remove ads & support development
                </Text>
              </View>
              <Button
                title="Upgrade"
                onPress={() => router.push('/premium')}
                size="small"
              />
            </View>
          </Card>
        ) : (
          <Card style={styles.premiumActiveCard}>
            <View style={styles.premiumContent}>
              <Ionicons name="checkmark-circle" size={32} color={Colors.success} />
              <Text style={styles.premiumActiveText}>Premium Active</Text>
            </View>
          </Card>
        )}

        {/* Notifications Section */}
        <Text style={styles.sectionTitle}>Notifications</Text>
        <Card style={styles.settingsCard}>
          <SettingRow
            label="Daily Reminders"
            description="Get notified to complete your daily plank"
            value={settings.notificationsEnabled}
            onValueChange={handleNotificationToggle}
          />
        </Card>

        {/* Feedback Section */}
        <Text style={styles.sectionTitle}>Feedback</Text>
        <Card style={styles.settingsCard}>
          <SettingRow
            label="Sound Effects"
            description="Play sounds during workouts"
            value={settings.soundEnabled}
            onValueChange={(value) => updateSettings({ soundEnabled: value })}
          />

          <SettingRow
            label="Haptic Feedback"
            description="Vibration during exercises"
            value={settings.hapticEnabled}
            onValueChange={(value) => updateSettings({ hapticEnabled: value })}
          />
        </Card>

        {/* Account Section */}
        <Text style={styles.sectionTitle}>Account</Text>
        <Card style={styles.settingsCard}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Member Since</Text>
            <Text style={styles.infoValue}>
              {new Date(user.createdAt).toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Total Sessions</Text>
            <Text style={styles.infoValue}>{user.totalSessions}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Current Streak</Text>
            <Text style={styles.infoValue}>🔥 {user.streak} days</Text>
          </View>
        </Card>

        {/* Danger Zone */}
        <Text style={styles.sectionTitle}>Danger Zone</Text>
        <Card style={styles.dangerCard}>
          <Text style={styles.dangerText}>
            Reset all your data and start fresh. This action cannot be undone.
          </Text>
          <Button
            title="Reset All Data"
            onPress={handleReset}
            variant="secondary"
            loading={isResetting}
            style={styles.dangerButton}
          />
        </Card>

        {/* App Info */}
        <View style={styles.appInfo}>
          <Text style={styles.appName}>IRON PLANK</Text>
          <Text style={styles.appVersion}>Version 1.0.0</Text>
          <Text style={styles.appTagline}>Forge Your Core</Text>
        </View>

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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
    marginTop: Spacing.lg,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  premiumCard: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.accent,
    marginBottom: Spacing.lg,
  },
  premiumActiveCard: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.success,
    marginBottom: Spacing.lg,
  },
  premiumContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  premiumIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  premiumText: {
    flex: 1,
  },
  premiumTitle: {
    ...Fonts.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  premiumDescription: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
  premiumActiveText: {
    ...Fonts.h3,
    color: Colors.success,
    fontWeight: '700',
  },
  settingsCard: {
    backgroundColor: Colors.surface,
    padding: 0,
    paddingHorizontal: Spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoLabel: {
    ...Fonts.bodyLarge,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  infoValue: {
    ...Fonts.bodyLarge,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  dangerCard: {
    backgroundColor: Colors.surface,
    borderWidth: 2,
    borderColor: Colors.error,
  },
  dangerText: {
    ...Fonts.body,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    lineHeight: 20,
  },
  dangerButton: {
    borderColor: Colors.error,
  },
  appInfo: {
    alignItems: 'center',
    marginTop: Spacing['2xl'],
    gap: Spacing.xs,
  },
  appName: {
    fontSize: 20,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: 2,
  },
  appVersion: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
  appTagline: {
    ...Fonts.caption,
    color: Colors.textSecondary,
    letterSpacing: 2,
    textTransform: 'uppercase',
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

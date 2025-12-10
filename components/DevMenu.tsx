// components/DevMenu.tsx
// Development menu - only shows in __DEV__ mode
import { useState, useEffect } from 'react';
import { Modal, View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { devHelpers } from '@/utils/devHelpers';
import { Colors, Fonts, Spacing, BorderRadius } from '@/constants';

export function DevMenu() {
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  // Only render in development
  if (!__DEV__) {
    return null;
  }

  const handleClearStorage = async () => {
    Alert.alert(
      'Clear All Data?',
      'This will reset the app to initial state',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await devHelpers.clearStorage();
            setVisible(false);
            router.replace('/');
          },
        },
      ]
    );
  };

  const handleResetOnboarding = async () => {
    await devHelpers.resetToOnboarding();
    setVisible(false);
    router.replace('/');
  };

  const handleViewStorage = async () => {
    await devHelpers.viewStorage();
    Alert.alert('Storage Logged', 'Check console for details');
  };

  return (
    <>
      {/* Floating Dev Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => setVisible(true)}
        activeOpacity={0.8}
      >
        <Ionicons name="bug" size={24} color={Colors.background} />
      </TouchableOpacity>

      {/* Dev Menu Modal */}
      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.menu}>
            <View style={styles.header}>
              <Text style={styles.title}>🛠️ Dev Menu</Text>
              <TouchableOpacity onPress={() => setVisible(false)}>
                <Ionicons name="close" size={28} color={Colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <View style={styles.actions}>
              <DevMenuItem
                icon="refresh"
                title="Clear All Storage"
                description="Reset app to initial state"
                onPress={handleClearStorage}
                color={Colors.error}
              />

              <DevMenuItem
                icon="arrow-back"
                title="Reset to Onboarding"
                description="Clear onboarding flag only"
                onPress={handleResetOnboarding}
                color={Colors.primary}
              />

              <DevMenuItem
                icon="eye"
                title="View Storage"
                description="Log all AsyncStorage to console"
                onPress={handleViewStorage}
                color={Colors.secondary}
              />

              <DevMenuItem
                icon="home"
                title="Go to Home"
                description="Navigate to home screen"
                onPress={() => {
                  setVisible(false);
                  router.push('/(tabs)/home');
                }}
                color={Colors.success}
              />

              <DevMenuItem
                icon="book"
                title="Go to Onboarding"
                description="View onboarding screens"
                onPress={() => {
                  setVisible(false);
                  router.push('/(onboarding)/welcome');
                }}
                color={Colors.accent}
              />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

interface DevMenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  onPress: () => void;
  color: string;
}

function DevMenuItem({ icon, title, description, onPress, color }: DevMenuItemProps) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={[styles.iconContainer, { backgroundColor: color }]}>
        <Ionicons name={icon} size={24} color={Colors.background} />
      </View>
      <View style={styles.menuText}>
        <Text style={styles.menuTitle}>{title}</Text>
        <Text style={styles.menuDescription}>{description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.textSecondary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  floatingButton: {
    position: 'absolute',
    bottom: 100,
    right: Spacing.lg,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.error,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  menu: {
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    paddingBottom: Spacing.xl,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.lg,
    borderBottomWidth: 2,
    borderBottomColor: Colors.border,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: Colors.textPrimary,
  },
  actions: {
    padding: Spacing.lg,
    gap: Spacing.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    gap: Spacing.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuText: {
    flex: 1,
  },
  menuTitle: {
    ...Fonts.bodyLarge,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  menuDescription: {
    ...Fonts.caption,
    color: Colors.textSecondary,
  },
});

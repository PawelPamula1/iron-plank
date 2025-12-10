// app/index.tsx
import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, Text, ActivityIndicator, StyleSheet, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/types/models';
import { Colors, Fonts } from '@/constants';

export default function Index() {
  const router = useRouter();
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.9);

  useEffect(() => {
    // Fade in animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start();

    checkOnboarding();
  }, []);

  async function checkOnboarding() {
    try {
      const hasOnboarded = await AsyncStorage.getItem(
        STORAGE_KEYS.ONBOARDING_COMPLETE
      );

      // Hold splash for dramatic effect
      await new Promise((resolve) => setTimeout(resolve, 1500));

      if (hasOnboarded) {
        router.replace('/(tabs)/home');
      } else {
        router.replace('/(onboarding)/welcome');
      }
    } catch (error) {
      console.error('Onboarding check error:', error);
      router.replace('/(onboarding)/welcome');
    }
  }

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Geometric accent */}
        <View style={styles.accentBar} />

        <Text style={styles.title}>IRON PLANK</Text>
        <Text style={styles.tagline}>Forge Your Core</Text>

        <ActivityIndicator
          size="large"
          color={Colors.primary}
          style={styles.loader}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  content: {
    alignItems: 'center',
    position: 'relative',
  },
  accentBar: {
    width: 60,
    height: 6,
    backgroundColor: Colors.primary,
    marginBottom: 32,
    borderRadius: 3,
  },
  title: {
    fontSize: 56,
    fontWeight: '900',
    color: Colors.textPrimary,
    letterSpacing: -2,
    marginBottom: 8,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 20,
    fontWeight: '500',
    color: Colors.textSecondary,
    letterSpacing: 4,
    textTransform: 'uppercase',
    marginBottom: 64,
  },
  loader: {
    marginTop: 24,
  },
});

// hooks/useFeedback.ts
import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';
import { useAppStore } from '@/store/appStore';

export function useFeedback() {
  const { settings } = useAppStore();

  const playHaptic = async (type: 'light' | 'medium' | 'heavy' | 'success') => {
    if (!settings.hapticEnabled) return;

    switch (type) {
      case 'light':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'medium':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        break;
      case 'heavy':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        break;
      case 'success':
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Success
        );
        break;
    }
  };

  const playSound = async (sound: 'start' | 'tick' | 'complete') => {
    if (!settings.soundEnabled) return;

    try {
      const soundFile = {
        start: require('@/assets/sounds/start.mp3'),
        tick: require('@/assets/sounds/tick.mp3'),
        complete: require('@/assets/sounds/complete.mp3'),
      }[sound];

      const { sound: audioSound } = await Audio.Sound.createAsync(soundFile);
      await audioSound.playAsync();

      // Unload after playing
      audioSound.setOnPlaybackStatusUpdate((status) => {
        if (status.isLoaded && status.didJustFinish) {
          audioSound.unloadAsync();
        }
      });
    } catch (error) {
      console.error('Sound playback error:', error);
    }
  };

  return {
    playHaptic,
    playSound,
  };
}

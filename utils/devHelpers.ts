// utils/devHelpers.ts
// Development helpers - remove before production build

import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '@/types/models';

/**
 * Clear all app data from AsyncStorage
 * Call this from React Native Debugger console: devHelpers.clearStorage()
 */
export async function clearStorage() {
  try {
    await AsyncStorage.clear();
    console.log('✅ AsyncStorage cleared successfully');
    console.log('🔄 Reload app to see onboarding');
  } catch (error) {
    console.error('❌ Failed to clear AsyncStorage:', error);
  }
}

/**
 * Clear only specific keys
 */
export async function clearSpecificKeys(keys: string[]) {
  try {
    await AsyncStorage.multiRemove(keys);
    console.log('✅ Keys cleared:', keys);
  } catch (error) {
    console.error('❌ Failed to clear keys:', error);
  }
}

/**
 * View all stored data
 */
export async function viewStorage() {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const items = await AsyncStorage.multiGet(keys);

    console.log('📦 AsyncStorage Contents:');
    items.forEach(([key, value]) => {
      console.log(`\n${key}:`);
      console.log(value ? JSON.parse(value) : 'null');
    });
  } catch (error) {
    console.error('❌ Failed to view storage:', error);
  }
}

/**
 * Reset to onboarding (clear only onboarding flag)
 */
export async function resetToOnboarding() {
  try {
    await AsyncStorage.removeItem(STORAGE_KEYS.ONBOARDING_COMPLETE);
    console.log('✅ Onboarding flag cleared');
    console.log('🔄 Reload app to see onboarding');
  } catch (error) {
    console.error('❌ Failed to reset onboarding:', error);
  }
}

// Export as namespace for easier console access
export const devHelpers = {
  clearStorage,
  clearSpecificKeys,
  viewStorage,
  resetToOnboarding,
};

// Make available globally in dev mode (optional)
if (__DEV__) {
  (global as any).devHelpers = devHelpers;
}

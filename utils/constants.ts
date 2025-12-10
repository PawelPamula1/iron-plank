// utils/constants.ts

/**
 * App-wide constants
 */

export const APP_CONFIG = {
  NAME: 'Iron Plank',
  TAGLINE: 'Forge Your Core',
  VERSION: '1.0.0',
};

export const PLANK_CONFIG = {
  MIN_TIME: 30, // Minimum plank time in seconds
  DAILY_INCREMENT: 5, // Seconds to add each day
  TICK_INTERVAL: 10, // Haptic feedback interval in seconds
};

export const PREMIUM_CONFIG = {
  PRICE: '$2.99',
  PRODUCT_ID: 'iron_plank_premium', // Replace with actual IAP product ID
};

export const AD_CONFIG = {
  // Replace with actual AdMob IDs
  BANNER_AD_UNIT_ID: __DEV__
    ? 'ca-app-pub-3940256099942544/6300978111' // Test ID
    : 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX', // Production ID

  INTERSTITIAL_AD_UNIT_ID: __DEV__
    ? 'ca-app-pub-3940256099942544/1033173712' // Test ID
    : 'ca-app-pub-XXXXXXXXXXXXXXXX/XXXXXXXXXX', // Production ID
};

export const DEFAULT_NOTIFICATION_TIME = '19:00';

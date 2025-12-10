// components/InterstitialAd.tsx
import { useEffect, useState } from 'react';

export function useInterstitialAd() {
  const [loaded, setLoaded] = useState(true); // Always loaded for testing

  useEffect(() => {
    console.log('[InterstitialAd] Interstitial ad initialized');
    console.log('[InterstitialAd] Ad loaded (simulated)');

    return () => {
      console.log('[InterstitialAd] Cleanup');
    };
  }, []);

  const showAd = () => {
    if (loaded) {
      console.log('[InterstitialAd] Would show interstitial ad now');
      console.log('[InterstitialAd] Configure AdMob to show real ads');
      // Simulate ad closed event
      setTimeout(() => {
        console.log('[InterstitialAd] Ad closed (simulated)');
      }, 1000);
    } else {
      console.log('[InterstitialAd] Ad not loaded yet');
    }
  };

  return { showAd, loaded };
}

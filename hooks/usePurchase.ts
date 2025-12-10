// hooks/usePurchase.ts
import { useEffect, useState } from 'react';
import * as IAP from 'react-native-iap';
import { Platform } from 'react-native';
import { useAppStore } from '@/store/appStore';
import { PREMIUM_CONFIG } from '@/utils/constants';

const PRODUCT_IDS = Platform.select({
  ios: [PREMIUM_CONFIG.PRODUCT_ID],
  android: [PREMIUM_CONFIG.PRODUCT_ID],
}) || [];

export function usePurchase() {
  const { setPremium } = useAppStore();
  const [products, setProducts] = useState<IAP.Product[]>([]);
  const [isPurchasing, setIsPurchasing] = useState(false);

  useEffect(() => {
    initIAP();

    return () => {
      IAP.endConnection();
    };
  }, []);

  const initIAP = async () => {
    try {
      await IAP.initConnection();
      const availableProducts = await IAP.getProducts({ skus: PRODUCT_IDS });
      setProducts(availableProducts);

      // Check for existing purchases
      await restorePurchases();
    } catch (error) {
      console.error('IAP init error:', error);
    }
  };

  const purchasePremium = async () => {
    if (isPurchasing) return;

    setIsPurchasing(true);

    try {
      await IAP.requestPurchase({ sku: PREMIUM_CONFIG.PRODUCT_ID });

      // Listen for purchase update
      const purchaseUpdateSubscription = IAP.purchaseUpdatedListener(
        async (purchase) => {
          const receipt = purchase.transactionReceipt;

          if (receipt) {
            try {
              // Finalize the transaction
              await IAP.finishTransaction({ purchase });

              // Update premium status
              await setPremium(true);
            } catch (error) {
              console.error('Purchase finalization error:', error);
            }
          }
        }
      );

      // Cleanup
      return () => {
        purchaseUpdateSubscription.remove();
      };
    } catch (error) {
      console.error('Purchase error:', error);
      throw error;
    } finally {
      setIsPurchasing(false);
    }
  };

  const restorePurchases = async () => {
    try {
      const purchases = await IAP.getAvailablePurchases();

      const hasPremium = purchases.some(
        (p) => p.productId === PREMIUM_CONFIG.PRODUCT_ID
      );

      if (hasPremium) {
        await setPremium(true);
      }
    } catch (error) {
      console.error('Restore purchases error:', error);
    }
  };

  return {
    products,
    isPurchasing,
    purchasePremium,
    restorePurchases,
  };
}

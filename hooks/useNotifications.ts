// hooks/useNotifications.ts
import { useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { useAppStore } from '@/store/appStore';
import {
  requestNotificationPermissions,
  scheduleDailyNotification,
  cancelAllNotifications,
  configureNotificationHandler,
} from '@/utils/notifications';

export function useNotifications() {
  const { settings, updateSettings } = useAppStore();

  useEffect(() => {
    configureNotificationHandler();
  }, []);

  const enableNotifications = async (time?: string) => {
    const hasPermission = await requestNotificationPermissions();

    if (!hasPermission) {
      return false;
    }

    const notificationTime = time || settings.notificationTime;
    await scheduleDailyNotification(notificationTime);
    await updateSettings({
      notificationsEnabled: true,
      notificationTime,
    });

    return true;
  };

  const disableNotifications = async () => {
    await cancelAllNotifications();
    await updateSettings({ notificationsEnabled: false });
  };

  const updateNotificationTime = async (time: string) => {
    if (settings.notificationsEnabled) {
      await scheduleDailyNotification(time);
    }
    await updateSettings({ notificationTime: time });
  };

  return {
    enableNotifications,
    disableNotifications,
    updateNotificationTime,
  };
}

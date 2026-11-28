import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import { useAppStore } from '@/store/app.store';
import { logServiceError } from '@/utils/error.utils';

// Configure default notification handler for foreground notifications
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const ANDROID_CHANNEL_ID = 'myhealthnest-reminders';

export const NotificationService = {
  async ensureChannel() {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
        name: 'Medicine & Follow-up Reminders',
        importance: 6, // AndroidImportance.HIGH
        sound: 'default',
      });
    }
  },

  async requestPermissions() {
    try {
      await this.ensureChannel();
      const { status: existingStatus } = await Notifications.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
      }
      return finalStatus === 'granted';
    } catch (error) {
      logServiceError('NotificationService', 'NOTIFICATION_FAILED', error);
      return false;
    }
  },

  async scheduleMedicineReminder(medicineName, timeStr) {
    try {
      const { notificationsEnabled } = useAppStore.getState().settings;
      if (!notificationsEnabled) return null;

      const hasPermission = await this.requestPermissions();
      if (!hasPermission) return null;

      const [hours, minutes] = timeStr.split(':').map(Number);
      if (Number.isNaN(hours) || Number.isNaN(minutes)) return null;

      // Privacy-safe generic message
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'MyHealthNest Reminder',
          body: `Time for your scheduled medicine (${timeStr}).`,
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: hours,
          minute: minutes,
          channelId: ANDROID_CHANNEL_ID,
        },
      });

      return notificationId;
    } catch (error) {
      logServiceError('NotificationService', 'NOTIFICATION_FAILED', error);
      return null;
    }
  },

  async scheduleFollowUpReminder(title, reminderDate) {
    try {
      const { notificationsEnabled } = useAppStore.getState().settings;
      if (!notificationsEnabled) return null;

      const hasPermission = await this.requestPermissions();
      if (!hasPermission) return null;

      let target;
      const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(reminderDate).trim());
      if (isoMatch) {
        const [, y, m, d] = isoMatch;
        target = new Date(Number(y), Number(m) - 1, Number(d), 9, 0, 0, 0);
      } else {
        target = new Date(reminderDate);
        if (!Number.isNaN(target.getTime())) {
          target.setHours(9, 0, 0, 0);
        }
      }

      if (Number.isNaN(target.getTime())) return null;

      const secondsUntil = Math.floor((target.getTime() - Date.now()) / 1000);
      if (secondsUntil <= 0) return null;

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'MyHealthNest Follow-up',
          body: `Upcoming appointment: ${title}`,
          sound: true,
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: secondsUntil,
          channelId: ANDROID_CHANNEL_ID,
        },
      });

      return notificationId;
    } catch (error) {
      logServiceError('NotificationService', 'NOTIFICATION_FAILED', error);
      return null;
    }
  },

  async cancelNotification(notificationId) {
    if (!notificationId) return;
    try {
      await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
      logServiceError('NotificationService', 'NOTIFICATION_FAILED', error);
    }
  },

  async cancelAllNotifications(notificationIds = []) {
    for (const id of notificationIds) {
      await this.cancelNotification(id);
    }
  },

  async cancelAllScheduled() {
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
    } catch (error) {
      logServiceError('NotificationService', 'NOTIFICATION_FAILED', error);
    }
  },
};

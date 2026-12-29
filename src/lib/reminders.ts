import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';

const REMINDER_ID = 'daily-gatha';
const CHANNEL_ID = 'daily-gatha';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function isReminderOn() {
  const { granted } = await Notifications.getPermissionsAsync();
  if (!granted) return false;
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled.some((item) => item.identifier === REMINDER_ID);
}

/** Returns false when the user has not allowed notifications. */
export async function turnReminderOn() {
  // Android 13+ only shows the permission prompt once a channel exists.
  await Notifications.setNotificationChannelAsync(CHANNEL_ID, {
    name: 'අද දවසේ ගාථාව',
    importance: AndroidImportance.DEFAULT,
  });
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return false;

  await Notifications.scheduleNotificationAsync({
    identifier: REMINDER_ID,
    content: {
      title: 'අද දවසේ ගාථාව',
      body: 'අද ගාථාව සහ එහි අර්ථය කියවන්න.',
      data: { url: '/gatha' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: 6,
      minute: 30,
      channelId: CHANNEL_ID,
    },
  });
  return true;
}

export function turnReminderOff() {
  return Notifications.cancelScheduledNotificationAsync(REMINDER_ID);
}

import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';

import { formatPoyaDate, reminderTime, upcomingPoya } from './poya';

export type Reminder = 'daily-gatha' | 'poya';

// Each reminder's name is its Android channel and the start of its notifications' identifiers.
const CHANNEL_NAMES: Record<Reminder, string> = {
  'daily-gatha': 'අද දවසේ ගාථාව',
  poya: 'පෝය දින',
};

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

async function scheduledIds(reminder: Reminder) {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  return scheduled.map((item) => item.identifier).filter((id) => id.startsWith(reminder));
}

async function schedule(reminder: Reminder) {
  if (reminder === 'daily-gatha') {
    await Notifications.scheduleNotificationAsync({
      identifier: reminder,
      content: {
        title: 'අද දවසේ ගාථාව',
        body: 'අද ගාථාව සහ එහි අර්ථය කියවන්න.',
        data: { url: '/gatha' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour: 6,
        minute: 30,
        channelId: reminder,
      },
    });
    return;
  }

  const now = new Date();
  for (const { date, name } of upcomingPoya(now)) {
    const when = reminderTime(date);
    if (when <= now) continue;
    await Notifications.scheduleNotificationAsync({
      identifier: `${reminder}-${date}`,
      content: {
        title: `හෙට ${name} පුර පසළොස්වක පෝය දිනයයි`,
        body: formatPoyaDate(date),
        data: { url: '/poya' },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: when,
        channelId: reminder,
      },
    });
  }
}

export async function isReminderOn(reminder: Reminder) {
  const { granted } = await Notifications.getPermissionsAsync();
  return granted && (await scheduledIds(reminder)).length > 0;
}

/** Returns false when the user has not allowed notifications. */
export async function turnReminderOn(reminder: Reminder) {
  // Android 13+ only shows the permission prompt once a channel exists.
  await Notifications.setNotificationChannelAsync(reminder, {
    name: CHANNEL_NAMES[reminder],
    importance: AndroidImportance.DEFAULT,
  });
  const { granted } = await Notifications.requestPermissionsAsync();
  if (granted) await schedule(reminder);
  return granted;
}

export async function turnReminderOff(reminder: Reminder) {
  for (const id of await scheduledIds(reminder)) {
    await Notifications.cancelScheduledNotificationAsync(id);
  }
}

/** Adds dates that arrived with an app update, for people who already have Poya reminders on. */
export async function extendPoyaReminders() {
  if (await isReminderOn('poya')) await schedule('poya');
}

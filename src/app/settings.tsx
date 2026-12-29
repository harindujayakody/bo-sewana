import { ScrollView } from 'react-native';

import { ReminderSwitch } from '@/components/reminder-switch';

export default function SettingsScreen() {
  return (
    <ScrollView contentContainerClassName="px-6 pb-10 pt-4">
      <ReminderSwitch reminder="daily-gatha" />
      <ReminderSwitch reminder="poya" />
    </ScrollView>
  );
}

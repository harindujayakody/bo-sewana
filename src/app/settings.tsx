import Constants from 'expo-constants';
import { router } from 'expo-router';
import { ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { LinkRow } from '@/components/link-row';
import { ReminderSwitch } from '@/components/reminder-switch';
import { Text } from '@/components/ui/text';
import { INFO_PAGES } from '@/data/info-pages';

export default function SettingsScreen() {
  const { bottom } = useSafeAreaInsets();
  return (
    <ScrollView
      contentContainerClassName="px-6 pt-2"
      contentContainerStyle={{ paddingBottom: bottom + 24 }}>
      <Text variant="title" accessibilityRole="header">
        සිහිකැඳවීම්
      </Text>
      <ReminderSwitch reminder="daily-gatha" />
      <ReminderSwitch reminder="poya" />

      <Text variant="title" accessibilityRole="header" className="pt-8">
        යෙදුම ගැන
      </Text>
      {INFO_PAGES.map(({ id, title }) => (
        <LinkRow
          key={id}
          label={title}
          onPress={() => router.navigate({ pathname: '/info/[id]', params: { id } })}
        />
      ))}
      <Text variant="label" className="pt-5 text-muted-foreground">
        අනුවාදය {Constants.expoConfig?.version}
      </Text>
    </ScrollView>
  );
}

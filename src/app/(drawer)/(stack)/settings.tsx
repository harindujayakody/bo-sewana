import Constants from 'expo-constants';
import { router } from 'expo-router';
import { ScrollView } from 'react-native';

import { AdFree } from '@/components/ad-free';
import { LinkRow } from '@/components/link-row';
import { ReminderSwitch } from '@/components/reminder-switch';
import { SavedFiles } from '@/components/saved-files';
import { Text } from '@/components/ui/text';
import { INFO_PAGES } from '@/data/info-pages';
import { ADS_ON } from '@/lib/ads-on';

export default function SettingsScreen() {
  return (
    <ScrollView contentContainerClassName="px-6 pb-6 pt-2">
      <Text variant="title" accessibilityRole="header">
        සිහිකැඳවීම්
      </Text>
      <ReminderSwitch reminder="daily-gatha" />
      <ReminderSwitch reminder="poya" />

      {ADS_ON && <AdFree />}
      <SavedFiles />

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

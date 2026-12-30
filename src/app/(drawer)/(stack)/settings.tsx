import Constants from 'expo-constants';
import { router } from 'expo-router';
import type { LucideIcon } from 'lucide-react-native';
import Database from 'lucide-react-native/icons/database';
import FileText from 'lucide-react-native/icons/file-text';
import Heart from 'lucide-react-native/icons/heart';
import Info from 'lucide-react-native/icons/info';
import Mail from 'lucide-react-native/icons/mail';
import Megaphone from 'lucide-react-native/icons/megaphone';
import ShieldCheck from 'lucide-react-native/icons/shield-check';
import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';

import { AdFree } from '@/components/ad-free';
import { LinkRow } from '@/components/link-row';
import { BoLeaf } from '@/components/logo';
import { ReminderSwitch } from '@/components/reminder-switch';
import { SavedFiles } from '@/components/saved-files';
import { Text } from '@/components/ui/text';
import { INFO_PAGES, type InfoPage } from '@/data/info-pages';
import { ADS_ON } from '@/lib/ads-on';
import { useColors } from '@/lib/theme';

const ICONS: Record<InfoPage['id'], LucideIcon> = {
  privacy: ShieldCheck,
  ads: Megaphone,
  terms: FileText,
  data: Database,
  contact: Mail,
  credits: Heart,
  about: Info,
};

export default function SettingsScreen() {
  const colors = useColors();
  return (
    <ScrollView contentContainerClassName="gap-8 px-4 pb-8 pt-3">
      <Section title="සිහිකැඳවීම්">
        <Rows>
          <ReminderSwitch reminder="daily-gatha" />
          <ReminderSwitch reminder="poya" />
        </Rows>
      </Section>

      <Section title="දුරකථනයේ ඉඩ">
        <SavedFiles />
      </Section>

      {ADS_ON && <AdFree />}

      <Section title="යෙදුම ගැන">
        <Rows>
          {INFO_PAGES.filter(({ id }) => ADS_ON || id !== 'ads').map(({ id, title }) => (
            <LinkRow
              key={id}
              icon={ICONS[id]}
              label={title}
              onPress={() => router.navigate({ pathname: '/info/[id]', params: { id } })}
            />
          ))}
        </Rows>
      </Section>

      <View className="items-center gap-2">
        <BoLeaf height={40} color={colors.primary} />
        <Text variant="label" className="text-muted-foreground">
          අනුවාදය {Constants.expoConfig?.version}
        </Text>
      </View>
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-3">
      <Text variant="title" accessibilityRole="header" className="px-1">
        {title}
      </Text>
      {children}
    </View>
  );
}

/** Rows on one soft card. The overlap hides the line under the last row. */
function Rows({ children }: { children: ReactNode }) {
  return (
    <View className="overflow-hidden rounded-2xl bg-secondary px-5">
      <View style={{ marginBottom: -1 }}>{children}</View>
    </View>
  );
}

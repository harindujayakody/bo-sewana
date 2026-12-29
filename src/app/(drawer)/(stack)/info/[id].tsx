import { Redirect, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Linking, ScrollView, View } from 'react-native';
import {
  AdsConsent,
  AdsConsentPrivacyOptionsRequirementStatus,
} from 'react-native-google-mobile-ads';

import { LinkRow } from '@/components/link-row';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { CONTACTS, INFO_PAGES, UPDATED } from '@/data/info-pages';
import { reportError } from '@/lib/firebase';

export default function InfoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const page = INFO_PAGES.find((item) => item.id === id);
  if (!page) return <Redirect href="/settings" />;

  return (
    <ScrollView contentContainerClassName="gap-7 px-6 pb-8 pt-2">
      <Stack.Screen options={{ title: 'යෙදුම ගැන' }} />
      <Text variant="display" accessibilityRole="header">
        {page.title}
      </Text>
      {page.sections.map(({ heading, text }) => (
        <View key={text[0]} className="gap-3">
          {heading && (
            <Text variant="card" accessibilityRole="header">
              {heading}
            </Text>
          )}
          {text.map((paragraph) => (
            <Text key={paragraph}>{paragraph}</Text>
          ))}
        </View>
      ))}
      {page.id === 'contact' && (
        <View>
          {CONTACTS.map(({ label, value, url }) => (
            <LinkRow
              key={url}
              label={`${label}\n${value}`}
              onPress={() => Linking.openURL(url).catch(reportError)}
            />
          ))}
        </View>
      )}
      {page.id === 'ads' && <AdChoices />}
      {page.id === 'privacy' && (
        <Text variant="label" className="text-muted-foreground">
          යාවත්කාලීන කළේ {UPDATED}
        </Text>
      )}
    </ScrollView>
  );
}

/** AdMob requires a way to change ad consent at any time, where consent applies. */
function AdChoices() {
  const [message, setMessage] = useState('');

  async function open() {
    try {
      const info = await AdsConsent.requestInfoUpdate();
      if (
        info.privacyOptionsRequirementStatus === AdsConsentPrivacyOptionsRequirementStatus.REQUIRED
      ) {
        await AdsConsent.showPrivacyOptionsForm();
      } else {
        setMessage('ඔබ සිටින ප්‍රදේශයට මෙම තේරීම අදාළ නොවේ.');
      }
    } catch (error) {
      reportError(error);
      setMessage('විවෘත කළ නොහැකි විය. අන්තර්ජාලය පරීක්ෂා කර නැවත උත්සාහ කරන්න.');
    }
  }

  return (
    <View className="gap-3">
      <Button onPress={open}>
        <Text>දැන්වීම් අවසරය වෙනස් කරන්න</Text>
      </Button>
      {message !== '' && <Text accessibilityLiveRegion="polite">{message}</Text>}
    </View>
  );
}

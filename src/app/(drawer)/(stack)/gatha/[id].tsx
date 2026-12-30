import { Redirect, Stack, useLocalSearchParams } from 'expo-router';

import { GathaReader } from '@/components/gatha-reader';
import { DAILY_GATHAS } from '@/data/gathas';

export default function GathaScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const gatha = DAILY_GATHAS.find((item) => item.id === id);
  if (!gatha) return <Redirect href="/gathas" />;

  return (
    <>
      <Stack.Screen options={{ title: gatha.title }} />
      <GathaReader gatha={gatha} />
    </>
  );
}

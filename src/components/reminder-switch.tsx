import { useEffect, useState } from 'react';
import { AppState, Linking, Pressable, Switch, View } from 'react-native';

import { reportError } from '@/lib/firebase';
import { isReminderOn, turnReminderOff, turnReminderOn, type Reminder } from '@/lib/reminders';
import { useColors } from '@/lib/theme';

import { Button } from './ui/button';
import { Text } from './ui/text';

const LABELS: Record<Reminder, { title: string; hint: string }> = {
  'daily-gatha': { title: 'උදේ ගාථාව මතක් කරන්න', hint: 'සෑම දිනකම උදේ 6.30ට පමණ' },
  poya: { title: 'පෝය දින මතක් කරන්න', hint: 'පෙර දින සවස 6.00ට පමණ' },
};

export function ReminderSwitch({ reminder }: { reminder: Reminder }) {
  const colors = useColors();
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(true);
  const [blocked, setBlocked] = useState(false);

  // Read again on return, because permission can change in the phone's settings.
  useEffect(() => {
    const refresh = () =>
      isReminderOn(reminder)
        .then(setOn)
        .catch(reportError)
        .finally(() => setBusy(false));
    refresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => subscription.remove();
  }, [reminder]);

  async function toggle() {
    setBusy(true);
    try {
      if (on) {
        await turnReminderOff(reminder);
        setOn(false);
      } else {
        const allowed = await turnReminderOn(reminder);
        setOn(allowed);
        setBlocked(!allowed);
      }
    } catch (error) {
      reportError(error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <View>
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: on, disabled: busy }}
        disabled={busy}
        onPress={toggle}
        className="min-h-20 flex-row items-center gap-4 border-b border-border py-4">
        <View className="flex-1">
          <Text className="font-sans-semibold">{LABELS[reminder].title}</Text>
          <Text variant="label" className="text-muted-foreground">
            {LABELS[reminder].hint}
          </Text>
        </View>
        {/* The whole row is the control, so the switch itself ignores touches. */}
        <View pointerEvents="none" importantForAccessibility="no-hide-descendants">
          <Switch
            value={on}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={on ? colors['primary-foreground'] : colors['muted-foreground']}
          />
        </View>
      </Pressable>

      {blocked && !on && (
        <View className="gap-3 pt-4">
          <Text>දැනුම්දීම් අවසර දී නැත. දුරකථනයේ සැකසුම් තුළ අවසර දෙන්න.</Text>
          <Button variant="outline" onPress={() => Linking.openSettings()}>
            <Text>දුරකථන සැකසුම් විවෘත කරන්න</Text>
          </Button>
        </View>
      )}
    </View>
  );
}

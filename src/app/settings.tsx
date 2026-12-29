import { useEffect, useState } from 'react';
import { AppState, Linking, Pressable, Switch, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { reportError } from '@/lib/firebase';
import { isReminderOn, turnReminderOff, turnReminderOn } from '@/lib/reminders';
import { useColors } from '@/lib/theme';

export default function SettingsScreen() {
  const colors = useColors();
  const [on, setOn] = useState(false);
  const [busy, setBusy] = useState(true);
  const [blocked, setBlocked] = useState(false);

  // Read again on return, because permission can change in the phone's settings.
  useEffect(() => {
    const refresh = () =>
      isReminderOn()
        .then(setOn)
        .catch(reportError)
        .finally(() => setBusy(false));
    refresh();
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') refresh();
    });
    return () => subscription.remove();
  }, []);

  async function toggle() {
    setBusy(true);
    try {
      if (on) {
        await turnReminderOff();
        setOn(false);
      } else {
        const allowed = await turnReminderOn();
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
    <View className="gap-4 px-6 pt-4">
      <Pressable
        accessibilityRole="switch"
        accessibilityState={{ checked: on, disabled: busy }}
        disabled={busy}
        onPress={toggle}
        className="min-h-20 flex-row items-center gap-4 border-b border-border py-4">
        <View className="flex-1">
          <Text className="font-sans-semibold">උදේ ගාථාව මතක් කරන්න</Text>
          <Text variant="label" className="text-muted-foreground">
            සෑම දිනකම උදේ 6.30ට පමණ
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
        <View className="gap-3">
          <Text>දැනුම්දීම් අවසර දී නැත. දුරකථනයේ සැකසුම් තුළ අවසර දෙන්න.</Text>
          <Button variant="outline" onPress={() => Linking.openSettings()}>
            <Text>දුරකථන සැකසුම් විවෘත කරන්න</Text>
          </Button>
        </View>
      )}
    </View>
  );
}

import { Tabs } from 'expo-router';
import { DrawerActions } from 'expo-router/react-navigation';

import { AppHeader } from '@/components/app-header';

export default function TabsLayout() {
  return (
    <Tabs
      // The bottom bar belongs to the whole app, not only to these pages.
      tabBar={() => null}
      screenOptions={{
        // Pages slide a little towards the tab that was tapped.
        animation: 'shift',
        header: ({ navigation, options }) => (
          <AppHeader
            title={options.title ?? ''}
            action="menu"
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          />
        ),
      }}>
      <Tabs.Screen name="index" options={{ headerShown: false }} />
      <Tabs.Screen name="gathas" options={{ title: 'ගාථා' }} />
      <Tabs.Screen name="kavi-bana" options={{ title: 'කවි බණ' }} />
      <Tabs.Screen name="books" options={{ title: 'පොත්' }} />
    </Tabs>
  );
}

import { Drawer } from 'expo-router/drawer';
import { useWindowDimensions } from 'react-native';

import { AppHeader } from '@/components/app-header';
import { DrawerMenu } from '@/components/drawer-menu';

export default function DrawerLayout() {
  const { width } = useWindowDimensions();
  return (
    <Drawer
      drawerContent={({ navigation }) => <DrawerMenu close={() => navigation.closeDrawer()} />}
      screenOptions={{
        // Drag from anywhere, with the page sliding along. The edge itself belongs to system Back.
        drawerType: 'slide',
        swipeEdgeWidth: width,
        drawerStyle: { width: Math.min(width * 0.82, 340) },
        header: ({ navigation }) => (
          <AppHeader title="බෝ සෙවන" action="menu" onPress={() => navigation.openDrawer()} />
        ),
      }}>
      <Drawer.Screen name="index" />
    </Drawer>
  );
}

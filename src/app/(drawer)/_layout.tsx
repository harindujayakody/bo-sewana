import { Drawer } from 'expo-router/drawer';
import { useWindowDimensions } from 'react-native';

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
        headerShown: false,
      }}>
      <Drawer.Screen name="(tabs)" />
    </Drawer>
  );
}

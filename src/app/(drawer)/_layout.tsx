import { Drawer } from 'expo-router/drawer';
import { useWindowDimensions } from 'react-native';

import { DrawerMenu } from '@/components/drawer-menu';

export default function DrawerLayout() {
  const { width } = useWindowDimensions();
  return (
    <Drawer
      drawerContent={({ navigation }) => <DrawerMenu close={() => navigation.closeDrawer()} />}
      screenOptions={{
        // Slides over the page, which stays put behind a dark backdrop. Tap the backdrop to close.
        drawerType: 'front',
        overlayColor: 'rgba(0, 0, 0, 0.65)',
        // Drag from anywhere. The edge itself belongs to system Back.
        swipeEdgeWidth: width,
        drawerStyle: {
          width: Math.min(width * 0.82, 340),
          borderTopRightRadius: 24,
          borderBottomRightRadius: 24,
          overflow: 'hidden',
        },
        headerShown: false,
      }}>
      <Drawer.Screen name="(tabs)" />
    </Drawer>
  );
}

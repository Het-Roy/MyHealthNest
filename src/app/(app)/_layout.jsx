import React from 'react';
import { Dimensions } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { CustomDrawerContent } from '@/components/navigation/CustomDrawerContent';
import { useThemePalette } from '@/hooks/useThemePalette';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const DRAWER_WIDTH = Math.min(Math.round(SCREEN_WIDTH * 0.82), 340);

export default function AppDrawerLayout() {
  const palette = useThemePalette();

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        swipeEnabled: true,
        drawerType: 'front',
        drawerStyle: {
          width: DRAWER_WIDTH,
          backgroundColor: palette.card,
        },
        overlayColor: 'rgba(11, 42, 60, 0.35)',
      }}
    >
      <Drawer.Screen name="(tabs)" options={{ drawerLabel: 'Home' }} />
      <Drawer.Screen name="conditions/index" options={{ drawerLabel: 'Conditions' }} />
      <Drawer.Screen name="medicines/index" options={{ drawerLabel: 'Medicines' }} />
      <Drawer.Screen name="reminders/index" options={{ drawerLabel: 'Reminders' }} />
      <Drawer.Screen name="emergency-contacts/index" options={{ drawerLabel: 'Emergency Contacts' }} />
      <Drawer.Screen name="share" options={{ drawerLabel: 'Share Medical Records' }} />
      <Drawer.Screen name="export" options={{ drawerLabel: 'Export & Backup' }} />
      <Drawer.Screen name="settings/index" options={{ drawerLabel: 'Settings' }} />
      <Drawer.Screen name="settings/privacy" options={{ drawerLabel: 'Privacy & Security' }} />
      <Drawer.Screen name="settings/about" options={{ drawerLabel: 'About MyHealthNest' }} />
    </Drawer>
  );
}

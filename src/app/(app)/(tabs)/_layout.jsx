import React from 'react';
import { Tabs } from 'expo-router';
import { BottomTabBar } from '@/components/navigation/BottomTabBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="timeline" options={{ title: 'Records' }} />
      <Tabs.Screen name="add" options={{ title: 'Add Record' }} />
      <Tabs.Screen name="profile" options={{ title: 'Health Profile' }} />
    </Tabs>
  );
}

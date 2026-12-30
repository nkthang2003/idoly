import { Tabs } from 'expo-router';

import { copy } from '@/content/vi';
import {
  colors,
  dimensions,
  fontFamilies,
  typeScale,
} from '@/theme/tokens';

export default function TabsLayout() {
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{
        headerShown: false,
        sceneStyle: { backgroundColor: colors.surface.page },
        tabBarActiveTintColor: colors.brand.deepIndigo,
        tabBarInactiveTintColor: colors.text.secondary,
        tabBarLabelPosition: 'beside-icon',
        tabBarLabelStyle: {
          fontFamily: fontFamilies.bodySemiBold,
          fontSize: typeScale.nav.fontSize,
          lineHeight: typeScale.nav.lineHeight,
        },
        tabBarShowLabel: true,
        tabBarStyle: {
          minHeight: dimensions.bottomTab,
          backgroundColor: colors.surface.content,
          borderTopColor: colors.text.disabled,
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          tabBarAccessibilityLabel: copy.nav.home,
          tabBarLabel: copy.nav.home,
          title: copy.nav.home,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          tabBarAccessibilityLabel: copy.nav.explore,
          tabBarLabel: copy.nav.explore,
          title: copy.nav.explore,
        }}
      />
      <Tabs.Screen
        name="notifications"
        options={{
          tabBarAccessibilityLabel: copy.nav.notifications,
          tabBarLabel: copy.nav.notifications,
          title: copy.nav.notifications,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarAccessibilityLabel: copy.nav.profile,
          tabBarLabel: copy.nav.profile,
          title: copy.nav.profile,
        }}
      />
    </Tabs>
  );
}

import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { CalendarDays, House, Plus, UserRound } from 'lucide-react-native';
import { useThemePalette } from '@/hooks/useThemePalette';
import { radii, shadows, spacing } from '@/theme';

const TAB_CONFIG = {
  index: { label: 'Home', Icon: House, href: '/(app)/(tabs)' },
  timeline: { label: 'Records', Icon: CalendarDays, href: '/(app)/(tabs)/timeline' },
  add: { label: 'Add Record', Icon: Plus, isCenter: true, href: '/(app)/(tabs)/add' },
  profile: { label: 'Profile', Icon: UserRound, href: '/(app)/(tabs)/profile' },
};

export function BottomTabBar({ state, descriptors, emitter, navigateToTab, navigation }) {
  const palette = useThemePalette();
  const insets = useSafeAreaInsets();

  const routes = state?.routes || [];

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.card,
          borderTopColor: palette.border,
          paddingBottom: Math.max(insets.bottom, spacing.sm),
        },
      ]}
    >
      {routes.map((route, index) => {
        const config = TAB_CONFIG[route.name];
        if (!config) return null;

        const isFocused = state?.index === index;
        const options = descriptors?.[route.key]?.options || {};
        const IconComponent = config.Icon;

        const onPress = () => {
          const emitFn = emitter?.emit || navigation?.emit;
          const event =
            typeof emitFn === 'function'
              ? emitFn({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                })
              : null;

          if (!isFocused && !event?.defaultPrevented) {
            if (typeof navigateToTab === 'function') {
              navigateToTab(route.key);
            } else if (typeof navigation?.navigate === 'function') {
              navigation.navigate(route.name, route.params);
            } else {
              router.push(config.href);
            }
          }
        };

        if (config.isCenter) {
          return (
            <TouchableOpacity
              key={route.key}
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel || config.label}
              onPress={onPress}
              activeOpacity={0.85}
              style={styles.tabButton}
            >
              <View
                style={[
                  styles.addCircle,
                  shadows.md,
                  { backgroundColor: palette.primary },
                ]}
              >
                <IconComponent color={palette.white} size={24} strokeWidth={2.5} />
              </View>
              <Text
                style={[
                  styles.label,
                  {
                    color: isFocused ? palette.primary : palette.textMuted,
                    fontWeight: isFocused ? '700' : '600',
                  },
                ]}
              >
                {config.label}
              </Text>
            </TouchableOpacity>
          );
        }

        const tintColor = isFocused ? palette.primary : palette.textMuted;

        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel || config.label}
            onPress={onPress}
            activeOpacity={0.75}
            style={styles.tabButton}
          >
            <View
              style={[
                styles.iconPill,
                isFocused ? { backgroundColor: palette.surface } : null,
              ]}
            >
              <IconComponent color={tintColor} size={22} />
            </View>
            <Text
              style={[
                styles.label,
                {
                  color: tintColor,
                  fontWeight: isFocused ? '700' : '500',
                },
              ]}
            >
              {config.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    paddingTop: spacing.xs + 2,
    paddingHorizontal: spacing.xs,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  iconPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radii.full,
  },
  addCircle: {
    width: 46,
    height: 46,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -14,
  },
  label: {
    fontSize: 11,
  },
});

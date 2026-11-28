import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useThemePalette } from '@/hooks/useThemePalette';
import { radii, spacing, typography } from '@/theme';

export function DrawerMenuItem({
  icon,
  label,
  active = false,
  prominent = false,
  badge = null,
  onPress,
}) {
  const palette = useThemePalette();

  const backgroundColor = prominent
    ? palette.primary
    : active
    ? palette.surface
    : 'transparent';

  const textColor = prominent
    ? palette.white
    : active
    ? palette.primary
    : palette.text;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      accessibilityRole="menuitem"
      accessibilityState={{ selected: active }}
      style={[styles.item, { backgroundColor }]}
    >
      <View style={styles.iconWrapper}>{icon}</View>
      <Text
        numberOfLines={1}
        style={[
          styles.label,
          { color: textColor, fontWeight: active || prominent ? '700' : '500' },
        ]}
      >
        {label}
      </Text>
      {badge ? (
        <View
          style={[
            styles.badge,
            {
              backgroundColor: prominent
                ? 'rgba(255,255,255,0.22)'
                : palette.surface,
            },
          ]}
        >
          <Text
            style={[
              styles.badgeText,
              { color: prominent ? palette.white : palette.primary },
            ]}
          >
            {badge}
          </Text>
        </View>
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm + 3,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
    gap: spacing.md,
  },
  iconWrapper: {
    width: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    ...typography.bodyMedium,
    flex: 1,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radii.full,
  },
  badgeText: {
    ...typography.small,
    fontWeight: '700',
  },
});

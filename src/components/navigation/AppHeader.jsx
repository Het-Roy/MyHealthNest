import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { router, useNavigation } from 'expo-router';
import { ChevronLeft, Menu } from 'lucide-react-native';
import { useThemePalette } from '@/hooks/useThemePalette';
import { radii, spacing, typography } from '@/theme';

export function AppHeader({
  title,
  subtitle = null,
  showBack = false,
  onBack = null,
  rightAction = null,
}) {
  const palette = useThemePalette();
  const navigation = useNavigation();

  const handleLeftPress = () => {
    if (showBack) {
      if (onBack) {
        onBack();
      } else if (router.canGoBack?.()) {
        router.back();
      } else {
        router.replace('/(app)/(tabs)');
      }
      return;
    }
    let currentNav = navigation;
    while (currentNav) {
      if (typeof currentNav.openDrawer === 'function') {
        currentNav.openDrawer();
        return;
      }
      currentNav = currentNav.getParent?.();
    }
    navigation?.dispatch?.({ type: 'OPEN_DRAWER' });
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: palette.background,
          borderBottomColor: palette.border,
        },
      ]}
    >
      <TouchableOpacity
        onPress={handleLeftPress}
        accessibilityRole="button"
        accessibilityLabel={showBack ? 'Go back' : 'Open navigation menu'}
        style={[
          styles.iconButton,
          { backgroundColor: palette.card, borderColor: palette.border },
        ]}
      >
        {showBack ? (
          <ChevronLeft color={palette.text} size={22} />
        ) : (
          <Menu color={palette.primary} size={22} />
        )}
      </TouchableOpacity>

      <View style={styles.titleContainer}>
        <Text numberOfLines={1} style={[styles.title, { color: palette.text }]}>
          {title}
        </Text>
        {subtitle ? (
          <Text
            numberOfLines={1}
            style={[styles.subtitle, { color: palette.textSecondary }]}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>

      <View style={styles.rightContainer}>{rightAction}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: radii.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    flex: 1,
    gap: 2,
  },
  title: {
    ...typography.h3,
    fontWeight: '700',
  },
  subtitle: {
    ...typography.small,
  },
  rightContainer: {
    minWidth: 42,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});

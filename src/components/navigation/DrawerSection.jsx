import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '@/theme';

export function DrawerSection({ title, children, showDivider = true }) {
  return (
    <View style={styles.section}>
      {title ? <Text style={styles.heading}>{title}</Text> : null}
      <View style={styles.items}>{children}</View>
      {showDivider ? <View style={styles.divider} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: spacing.xs,
  },
  heading: {
    ...typography.small,
    color: '#647C89',
    fontWeight: '700',
    letterSpacing: 1,
    paddingHorizontal: spacing.md,
    marginTop: spacing.xs,
    marginBottom: 2,
    textTransform: 'uppercase',
  },
  items: {
    gap: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#E5EFECE6',
    marginVertical: spacing.sm,
    marginHorizontal: spacing.md,
  },
});

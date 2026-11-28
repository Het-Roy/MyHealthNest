import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Info, ShieldAlert } from 'lucide-react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { AppHeader } from '@/components/navigation/AppHeader';
import { Card } from '@/components/ui/Card';
import { Logo } from '@/components/ui/Logo';
import { useThemePalette } from '@/hooks/useThemePalette';
import { spacing, typography } from '@/theme';

export default function AboutScreen() {
  const palette = useThemePalette();

  return (
    <ScreenContainer>
      <AppHeader title="About MyHealthNest" />

      <Card style={styles.heroCard}>
        <Logo size={72} />
        <Text style={[styles.appName, { color: palette.text }]}>MyHealthNest</Text>
        <Text style={[styles.version, { color: palette.primary }]}>Version 1.0.0</Text>
        <Text style={[styles.tagline, { color: palette.textSecondary }]}>
          Your Health. Your History. Your Safe Space.
        </Text>
      </Card>

      <Card style={styles.card}>
        <View style={styles.row}>
          <Info color={palette.primary} size={20} />
          <Text style={[styles.title, { color: palette.text }]}>About the App</Text>
        </View>
        <Text style={[styles.body, { color: palette.textSecondary }]}>
          MyHealthNest is a privacy-focused, offline-first personal medical record manager designed to help you capture, organize, and selectively share your medical history directly from your mobile device.
        </Text>
      </Card>

      <Card variant="alert" style={styles.card}>
        <View style={styles.row}>
          <ShieldAlert color={palette.alert} size={20} />
          <Text style={[styles.title, { color: palette.alert }]}>Medical Disclaimer</Text>
        </View>
        <Text style={[styles.body, { color: palette.text }]}>
          MyHealthNest stores user-entered medical records, schedules, and emergency information for personal organization only. It does not provide medical advice, diagnoses, or dosage recommendations. Always consult a qualified healthcare professional or call emergency services in urgent situations.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xl,
  },
  appName: {
    ...typography.h1,
    marginTop: spacing.sm,
  },
  version: {
    ...typography.label,
  },
  tagline: {
    ...typography.body,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  card: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    ...typography.h3,
  },
  body: {
    ...typography.body,
  },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { AlertCircle, HardDrive, Lock, Share2, ShieldCheck } from 'lucide-react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { AppHeader } from '@/components/navigation/AppHeader';
import { Card } from '@/components/ui/Card';
import { useThemePalette } from '@/hooks/useThemePalette';
import { spacing, typography } from '@/theme';

export default function PrivacySecurityScreen() {
  const palette = useThemePalette();

  return (
    <ScreenContainer>
      <AppHeader title="Privacy & Security" subtitle="How MyHealthNest protects your data" />

      <Card style={styles.card}>
        <View style={styles.row}>
          <HardDrive color={palette.primary} size={20} />
          <Text style={[styles.title, { color: palette.text }]}>100% Offline Local Storage</Text>
        </View>
        <Text style={[styles.body, { color: palette.textSecondary }]}>
          All medical records, scanned images, medicines, and profile details are stored exclusively inside your device’s private application document directory. There is no cloud synchronization or external server.
        </Text>
      </Card>

      <Card style={styles.card}>
        <View style={styles.row}>
          <Lock color={palette.primary} size={20} />
          <Text style={[styles.title, { color: palette.text }]}>Biometric Vault & Auto-Lock</Text>
        </View>
        <Text style={[styles.body, { color: palette.textSecondary }]}>
          Native Face ID, Fingerprint, or device passcode protects access to the vault, Doctor Mode, and permanent data deletion. Auto-lock secures the app when backgrounded past your configured timeout.
        </Text>
      </Card>

      <Card style={styles.card}>
        <View style={styles.row}>
          <Share2 color={palette.primary} size={20} />
          <Text style={[styles.title, { color: palette.text }]}>Explicit Selective Sharing</Text>
        </View>
        <Text style={[styles.body, { color: palette.textSecondary }]}>
          Data never leaves your device without your explicit confirmation. Emergency Card visibility is strictly limited to the fields you choose.
        </Text>
      </Card>

      <Card variant="surface" style={styles.card}>
        <View style={styles.row}>
          <AlertCircle color={palette.primary} size={20} />
          <Text style={[styles.title, { color: palette.text }]}>Security Limitations</Text>
        </View>
        <Text style={[styles.body, { color: palette.textSecondary }]}>
          Files are isolated within the operating system’s private app sandbox, but individual JSON and image files are not encrypted with a separate per-file cipher at rest. Always keep your device OS lock screen enabled.
        </Text>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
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

import React, { useState } from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { File } from 'expo-file-system';
import { AlertTriangle, Download, FileText, HardDrive } from 'lucide-react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { AppHeader } from '@/components/navigation/AppHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { SharingService } from '@/services/sharing.service';
import { StorageService } from '@/services/storage.service';
import { getExportsDirectory } from '@/storage/paths';
import { useThemePalette } from '@/hooks/useThemePalette';
import { radii, spacing, typography } from '@/theme';

export default function ExportBackupScreen() {
  const palette = useThemePalette();
  const [isExporting, setIsExporting] = useState(false);

  const handleExportBackup = () => {
    Alert.alert(
      'Security Warning',
      'Exporting creates a backup file outside MyHealthNest’s private storage. Make sure you store or share it in a trusted location.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Create Backup File',
          onPress: async () => {
            setIsExporting(true);
            try {
              const [
                profile,
                allergies,
                records,
                conditions,
                medicines,
                contacts,
                reminders,
              ] = await Promise.all([
                StorageService.getProfile(),
                StorageService.getAllergies(),
                StorageService.getRecords(),
                StorageService.getConditions(),
                StorageService.getMedicines(),
                StorageService.getContacts(),
                StorageService.getReminders(),
              ]);

              const backupPayload = {
                app: 'MyHealthNest',
                exportedAt: new Date().toISOString(),
                profile,
                allergies,
                records,
                conditions,
                medicines,
                contacts,
                reminders,
              };

              const exportsDir = getExportsDirectory();
              if (!exportsDir.exists) {
                exportsDir.create({ idempotent: true });
              }
              const fileName = `myhealthnest-backup-${Date.now()}.json`;
              const exportFile = new File(exportsDir, fileName);
              await exportFile.write(JSON.stringify(backupPayload, null, 2));

              await SharingService.shareFile(exportFile.uri);
            } catch (err) {
              Alert.alert('Export Failed', err.message || 'Could not export backup.');
            } finally {
              setIsExporting(false);
            }
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer>
      <AppHeader title="Export & Backup" subtitle="Offline local data backup" />

      <Card variant="alert" style={styles.warningCard}>
        <View style={styles.row}>
          <AlertTriangle color={palette.alert} size={22} />
          <Text style={[styles.warningTitle, { color: palette.alert }]}>
            Leaves Private Vault Storage
          </Text>
        </View>
        <Text style={[styles.warningText, { color: palette.text }]}>
          Exporting creates a portable JSON backup file outside the application’s private storage. MyHealthNest never uploads your records to any cloud server automatically.
        </Text>
      </Card>

      <Card style={styles.infoCard}>
        <View style={styles.row}>
          <HardDrive color={palette.primary} size={20} />
          <Text style={[styles.infoTitle, { color: palette.text }]}>
            What is included
          </Text>
        </View>
        <Text style={[styles.infoText, { color: palette.textSecondary }]}>
          • Health Profile, Allergies, Surgeries & Vaccinations{'\n'}
          • Medical Record metadata and local image references{'\n'}
          • Conditions, Active & Past Medicines, Reminders{'\n'}
          • Emergency Contacts
        </Text>
      </Card>

      <Button
        title="Export Local Backup (.json)"
        loading={isExporting}
        icon={<Download color={palette.white} size={20} />}
        onPress={handleExportBackup}
        style={{ marginTop: spacing.md }}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  warningCard: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  warningTitle: {
    ...typography.h3,
    fontWeight: '700',
  },
  warningText: {
    ...typography.body,
  },
  infoCard: {
    gap: spacing.sm,
  },
  infoTitle: {
    ...typography.h3,
  },
  infoText: {
    ...typography.body,
    lineHeight: 24,
  },
});

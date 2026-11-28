import React, { useEffect, useState } from 'react';
import {
  Alert,
  Linking,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  MessageSquare,
  Phone,
  Plus,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react-native';
import { ScreenContainer } from '@/components/layout/ScreenContainer';
import { AppHeader } from '@/components/navigation/AppHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { Input } from '@/components/ui/Input';
import { useContactsStore } from '@/features/emergency-contacts/contacts.store';
import { useThemePalette } from '@/hooks/useThemePalette';
import { RELATIONSHIPS } from '@/types/common.types';
import { radii, spacing, typography } from '@/theme';

export default function EmergencyContactsScreen() {
  const palette = useThemePalette();
  const {
    contacts,
    loadContacts,
    addContact,
    updateContact,
    deleteContact,
    importContact,
  } = useContactsStore();

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [relationship, setRelationship] = useState('Spouse');
  const [isPrimary, setIsPrimary] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadContacts();
  }, []);

  const handleImport = async () => {
    const result = await importContact();
    if (!result.success && result.error) {
      Alert.alert(
        'Import Contact',
        `${result.error} You can still add contacts manually.`
      );
    }
  };

  const handleSave = async () => {
    if (!name.trim() || !phone.trim()) {
      setError('Name and phone number are required.');
      return;
    }
    setError('');
    try {
      await addContact({ name, phone, relationship, isPrimary });
      setName('');
      setPhone('');
      setIsPrimary(false);
      setIsAddOpen(false);
    } catch (err) {
      setError(err?.message || 'Could not save emergency contact.');
    }
  };

  const handleDelete = (id, contactName) => {
    Alert.alert('Remove Contact', `Remove ${contactName} from emergency contacts?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteContact(id) },
    ]);
  };

  return (
    <ScreenContainer>
      <AppHeader
        title="Emergency Contacts"
        subtitle="Primary & secondary contacts"
        rightAction={
          <TouchableOpacity
            onPress={() => setIsAddOpen(true)}
            style={[styles.addBtn, { backgroundColor: palette.primary }]}
          >
            <Plus color={palette.white} size={20} />
          </TouchableOpacity>
        }
      />

      <View style={styles.actionRow}>
        <Button
          title="Import from Phone"
          variant="secondary"
          icon={<UserPlus color={palette.text} size={18} />}
          onPress={handleImport}
          style={styles.halfBtn}
        />
        <Button
          title="Add Manually"
          icon={<Plus color={palette.white} size={18} />}
          onPress={() => setIsAddOpen(true)}
          style={styles.halfBtn}
        />
      </View>

      {contacts.length === 0 ? (
        <EmptyState
          icon={<Phone color={palette.primary} size={48} />}
          title="No Emergency Contacts"
          description="Add trusted family members or your family doctor for quick access in emergencies."
          actionLabel="Add Contact"
          onAction={() => setIsAddOpen(true)}
        />
      ) : (
        <View style={styles.list}>
          {contacts.map((c) => (
            <Card key={c.id} style={styles.card}>
              <View style={styles.cardTop}>
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={styles.nameRow}>
                    <Text style={[styles.name, { color: palette.text }]}>{c.name}</Text>
                    {c.isPrimary ? <Badge label="PRIMARY" tone="primary" /> : null}
                  </View>
                  <Text style={[styles.meta, { color: palette.textSecondary }]}>
                    {c.relationship} • {c.phone}
                  </Text>
                </View>

                <TouchableOpacity onPress={() => handleDelete(c.id, c.name)}>
                  <Trash2 color={palette.alert} size={18} />
                </TouchableOpacity>
              </View>

              <View style={styles.cardActions}>
                <TouchableOpacity
                  onPress={() => Linking.openURL(`tel:${c.phone}`)}
                  style={[styles.pillBtn, { backgroundColor: palette.surface }]}
                >
                  <Phone color={palette.primary} size={15} />
                  <Text style={[styles.pillText, { color: palette.primary }]}>Call</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  onPress={() => Linking.openURL(`sms:${c.phone}`)}
                  style={[styles.pillBtn, { backgroundColor: palette.surface }]}
                >
                  <MessageSquare color={palette.primary} size={15} />
                  <Text style={[styles.pillText, { color: palette.primary }]}>Message</Text>
                </TouchableOpacity>

                {!c.isPrimary ? (
                  <TouchableOpacity
                    onPress={() => updateContact(c.id, { isPrimary: true })}
                    style={[styles.pillBtn, { backgroundColor: palette.surfaceSecondary }]}
                  >
                    <Text style={[styles.pillText, { color: palette.text }]}>
                      Set Primary
                    </Text>
                  </TouchableOpacity>
                ) : null}
              </View>
            </Card>
          ))}
        </View>
      )}

      <Modal visible={isAddOpen} animationType="slide">
        <ScreenContainer keyboardAvoiding>
          <View style={styles.modalHeader}>
            <Text style={[styles.modalTitle, { color: palette.text }]}>
              Add Emergency Contact
            </Text>
            <TouchableOpacity
              onPress={() => {
                setError('');
                setIsAddOpen(false);
              }}
            >
              <X color={palette.text} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.form}>
            <Input
              label="Full Name *"
              placeholder="e.g. Sarah Morgan"
              value={name}
              onChangeText={setName}
              error={error}
            />
            <Input
              label="Phone Number *"
              placeholder="e.g. +1 555-0199"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />

            <View style={{ gap: spacing.xs }}>
              <Text style={[styles.label, { color: palette.text }]}>Relationship</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {RELATIONSHIPS.map((rel) => (
                  <TouchableOpacity
                    key={rel}
                    onPress={() => setRelationship(rel)}
                    style={[
                      styles.chip,
                      {
                        backgroundColor:
                          relationship === rel ? palette.primary : palette.card,
                        borderColor: palette.border,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: relationship === rel ? palette.white : palette.text,
                      }}
                    >
                      {rel}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <TouchableOpacity
              onPress={() => setIsPrimary((prev) => !prev)}
              style={styles.checkboxRow}
            >
              <View
                style={[
                  styles.checkbox,
                  {
                    backgroundColor: isPrimary ? palette.primary : palette.card,
                    borderColor: palette.border,
                  },
                ]}
              />
              <Text style={[styles.checkboxLabel, { color: palette.text }]}>
                Set as Primary Emergency Contact
              </Text>
            </TouchableOpacity>

            <Button title="Save Contact" onPress={handleSave} />
          </View>
        </ScreenContainer>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: radii.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginVertical: spacing.sm,
  },
  halfBtn: {
    flex: 1,
  },
  list: {
    gap: spacing.sm,
    paddingBottom: spacing.xxl,
  },
  card: {
    padding: spacing.md,
    gap: spacing.md,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  name: {
    ...typography.h3,
  },
  meta: {
    ...typography.caption,
  },
  cardActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  pillBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
  },
  pillText: {
    ...typography.small,
    fontWeight: '600',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: spacing.md,
  },
  modalTitle: {
    ...typography.h2,
  },
  form: {
    gap: spacing.md,
  },
  label: {
    ...typography.label,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: radii.full,
    borderWidth: 1,
    marginRight: spacing.xs,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: radii.sm,
    borderWidth: 1,
  },
  checkboxLabel: {
    ...typography.body,
  },
});

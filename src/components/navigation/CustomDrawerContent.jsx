import React from 'react';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { DrawerContentScrollView } from 'expo-router/drawer';
import { router, usePathname } from 'expo-router';
import {
  Bell,
  Download,
  FolderHeart,
  Home,
  Info,
  Phone,
  Pill,
  Settings,
  Share2,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react-native';
import { Logo } from '@/components/ui/Logo';
import { AuthService } from '@/services/auth.service';
import { useProfileStore } from '@/features/profile/profile.store';
import { useThemePalette } from '@/hooks/useThemePalette';
import { radii, spacing, typography } from '@/theme';
import { DrawerMenuItem } from './DrawerMenuItem';
import { DrawerSection } from './DrawerSection';

export function CustomDrawerContent(props) {
  const palette = useThemePalette();
  const pathname = usePathname();
  const profile = useProfileStore((state) => state.profile);

  const closeDrawerSafely = () => {
    if (typeof props.navigation?.closeDrawer === 'function') {
      props.navigation.closeDrawer();
    } else {
      props.navigation?.dispatch?.({ type: 'CLOSE_DRAWER' });
    }
  };

  const navigateAndClose = (href) => {
    closeDrawerSafely();
    router.push(href);
  };

  const handleDoctorMode = async () => {
    closeDrawerSafely();
    try {
      const result = await AuthService.authenticateUser('Authorize Doctor Mode Access');
      if (result.success) {
        router.push('/doctor-mode');
      } else {
        Alert.alert('Access Denied', 'Authentication is required to enter Doctor Mode.');
      }
    } catch {
      Alert.alert('Authentication Error', 'Could not verify biometric authorization.');
    }
  };

  const isRouteActive = (prefix) => {
    if (prefix === '/(tabs)') {
      return (
        pathname === '/' ||
        pathname === '/timeline' ||
        pathname === '/add' ||
        pathname === '/profile'
      );
    }
    return pathname === prefix || pathname.startsWith(`${prefix}/`);
  };

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={[styles.scrollContent, { backgroundColor: palette.card }]}
      showsVerticalScrollIndicator={false}
    >
      {/* DRAWER HEADER */}
      <View style={[styles.header, { borderBottomColor: palette.border }]}>
        <View style={styles.brandRow}>
          <Logo size={44} />
          <View style={styles.brandText}>
            <Text style={[styles.appName, { color: palette.text }]}>MyHealthNest</Text>
            <Text style={[styles.tagline, { color: palette.textMuted }]}>
              Your Health. Your History. Your Safe Space.
            </Text>
          </View>
        </View>

        <View style={[styles.welcomeBox, { backgroundColor: palette.surface }]}>
          <Text style={[styles.welcomeLabel, { color: palette.primary }]}>Welcome back</Text>
          <Text numberOfLines={1} style={[styles.welcomeName, { color: palette.text }]}>
            {profile?.name || 'Personal Health Vault'}
          </Text>
        </View>
      </View>

      {/* GROUP 1: QUICK ACCESS */}
      <DrawerSection title="Quick Access">
        <DrawerMenuItem
          icon={<Stethoscope color={palette.white} size={20} />}
          label="Doctor Mode"
          badge="READ ONLY"
          prominent
          onPress={handleDoctorMode}
        />
        <DrawerMenuItem
          icon={<ShieldAlert color={palette.alert} size={20} />}
          label="Emergency Card"
          active={isRouteActive('/emergency-card')}
          onPress={() => navigateAndClose('/emergency-card')}
        />
        <DrawerMenuItem
          icon={<Home color={palette.primary} size={20} />}
          label="Home & Tabs"
          active={isRouteActive('/(tabs)')}
          onPress={() => navigateAndClose('/(app)/(tabs)')}
        />
      </DrawerSection>

      {/* GROUP 2: HEALTH MANAGEMENT */}
      <DrawerSection title="Health Management">
        <DrawerMenuItem
          icon={<FolderHeart color={palette.primary} size={20} />}
          label="Conditions"
          active={isRouteActive('/conditions')}
          onPress={() => navigateAndClose('/conditions')}
        />
        <DrawerMenuItem
          icon={<Pill color={palette.primary} size={20} />}
          label="Medicines"
          active={isRouteActive('/medicines')}
          onPress={() => navigateAndClose('/medicines')}
        />
        <DrawerMenuItem
          icon={<Bell color={palette.primary} size={20} />}
          label="Reminders"
          active={isRouteActive('/reminders')}
          onPress={() => navigateAndClose('/reminders')}
        />
        <DrawerMenuItem
          icon={<Phone color={palette.primary} size={20} />}
          label="Emergency Contacts"
          active={isRouteActive('/emergency-contacts')}
          onPress={() => navigateAndClose('/emergency-contacts')}
        />
      </DrawerSection>

      {/* GROUP 3: SHARING AND DATA */}
      <DrawerSection title="Sharing and Data">
        <DrawerMenuItem
          icon={<Share2 color={palette.primary} size={20} />}
          label="Share Medical Records"
          active={isRouteActive('/share')}
          onPress={() => navigateAndClose('/share')}
        />
        <DrawerMenuItem
          icon={<Download color={palette.primary} size={20} />}
          label="Export & Backup"
          active={isRouteActive('/export')}
          onPress={() => navigateAndClose('/export')}
        />
      </DrawerSection>

      {/* GROUP 4: APPLICATION */}
      <DrawerSection title="Application" showDivider={false}>
        <DrawerMenuItem
          icon={<Settings color={palette.primary} size={20} />}
          label="Settings"
          active={pathname === '/settings'}
          onPress={() => navigateAndClose('/settings')}
        />
        <DrawerMenuItem
          icon={<ShieldCheck color={palette.primary} size={20} />}
          label="Privacy & Security"
          active={pathname === '/settings/privacy'}
          onPress={() => navigateAndClose('/settings/privacy')}
        />
        <DrawerMenuItem
          icon={<Info color={palette.primary} size={20} />}
          label="About MyHealthNest"
          active={pathname === '/settings/about'}
          onPress={() => navigateAndClose('/settings/about')}
        />
      </DrawerSection>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingTop: spacing.xl,
    paddingBottom: spacing.xxl,
    paddingHorizontal: spacing.sm,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    marginBottom: spacing.sm,
    borderBottomWidth: 1,
    gap: spacing.md,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  brandText: {
    flex: 1,
    gap: 2,
  },
  appName: {
    ...typography.h3,
    fontWeight: '700',
  },
  tagline: {
    ...typography.small,
    lineHeight: 15,
  },
  welcomeBox: {
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    gap: 2,
  },
  welcomeLabel: {
    ...typography.small,
    fontWeight: '600',
  },
  welcomeName: {
    ...typography.bodyMedium,
    fontWeight: '700',
  },
});

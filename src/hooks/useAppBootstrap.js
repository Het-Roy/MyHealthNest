import { useEffect } from 'react';
import { router } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { AuthService } from '@/services/auth.service';
import { StorageService } from '@/services/storage.service';
import { useAppStore } from '@/store/app.store';
import { useAuthStore } from '@/store/auth.store';
import { useProfileStore } from '@/features/profile/profile.store';

export function useAppBootstrap() {
  const { setInitialized, setSettings, setMetadata } = useAppStore();
  const { setBiometricAvailable, setLocked, setAuthenticated } = useAuthStore();
  const { loadProfile } = useProfileStore();

  useEffect(() => {
    async function bootstrap() {
      try {
        await SplashScreen.preventAutoHideAsync().catch(() => {});

        // Initialize storage (create directories, run migrations)
        try {
          await StorageService.initialize();
        } catch {
          // Storage init can fail on first launch; directories may
          // already exist or will be lazily created on first write.
        }

        // Read persisted data — these never throw; they return
        // safe defaults when native I/O is unavailable.
        const settings = await StorageService.getSettings();
        const metadata = await StorageService.getMetadata();

        setSettings(settings);
        setMetadata(metadata);

        // Load profile into the Zustand store AND get the value
        // so the routing decision below is consistent.
        await loadProfile();
        const profile = useProfileStore.getState().profile;

        let bioAvailable = false;
        try {
          bioAvailable = await AuthService.checkBiometricAvailability();
        } catch {
          // Biometric check can fail on emulators or unsupported devices
        }
        setBiometricAvailable(bioAvailable);

        setInitialized(true, null);
        await SplashScreen.hideAsync().catch(() => {});

        // Routing logic
        if (!metadata.onboardingCompleted) {
          router.replace('/onboarding');
        } else if (!profile) {
          router.replace('/profile-setup');
        } else if (settings.biometricEnabled && bioAvailable) {
          setLocked(true);
          router.replace('/lock');
        } else {
          setAuthenticated(true);
          router.replace('/(app)/(tabs)');
        }
      } catch (error) {
        setInitialized(true, error?.message || 'Bootstrap failed');
        await SplashScreen.hideAsync().catch(() => {});
        // Fall back to main app tabs instead of re-showing onboarding
        // when the user has already completed setup before.
        try {
          const metadata = await StorageService.getMetadata();
          if (metadata.onboardingCompleted) {
            const profile = useProfileStore.getState().profile;
            if (profile) {
              setAuthenticated(true);
              router.replace('/(app)/(tabs)');
              return;
            }
          }
        } catch {
          // ignore — fall through to onboarding
        }
        router.replace('/onboarding');
      }
    }

    bootstrap();
  }, []);
}

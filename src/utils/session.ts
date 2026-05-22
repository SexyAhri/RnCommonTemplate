import { useAppStore, type UserProfile } from '@/store/useAppStore';
import { storage, storageKeys } from '@/utils/storage';

export const session = {
  async bootstrap() {
    try {
      const [token, user] = await Promise.all([
        storage.getString(storageKeys.authToken),
        storage.getJson<UserProfile>(storageKeys.userProfile),
      ]);

      useAppStore.getState().setSession({ token, user });
    } finally {
      useAppStore.getState().setBootstrapped(true);
    }
  },

  async save(token: string, user?: UserProfile | null) {
    await storage.setString(storageKeys.authToken, token);

    if (user) {
      await storage.setJson(storageKeys.userProfile, user);
    }

    useAppStore.getState().setSession({ token, user });
  },

  async clear() {
    await Promise.all([storage.remove(storageKeys.authToken), storage.remove(storageKeys.userProfile)]);
    useAppStore.getState().resetSession();
  },
};

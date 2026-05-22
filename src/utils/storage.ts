import AsyncStorage from '@react-native-async-storage/async-storage';

export const storageKeys = {
  authToken: 'auth:token',
  userProfile: 'user:profile',
  appSettings: 'app:settings',
} as const;

type StorageKey = (typeof storageKeys)[keyof typeof storageKeys] | string;

export const storage = {
  async getString(key: StorageKey) {
    return AsyncStorage.getItem(key);
  },

  async setString(key: StorageKey, value: string) {
    await AsyncStorage.setItem(key, value);
  },

  async getJson<T>(key: StorageKey): Promise<T | null> {
    const value = await AsyncStorage.getItem(key);
    if (!value) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      return null;
    }
  },

  async setJson<T>(key: StorageKey, value: T) {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  },

  async remove(key: StorageKey) {
    await AsyncStorage.removeItem(key);
  },

  async clearAppData() {
    await AsyncStorage.multiRemove(Object.values(storageKeys));
  },
};

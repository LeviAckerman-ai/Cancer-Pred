import { WebSecureStorage } from 'expo-storage-universal-web';
import { Platform } from 'react-native';
import { createMMKV } from 'react-native-mmkv';
import { StateStorage } from 'zustand/middleware';

const nativeStorage = createMMKV();

const webSecureStorage = new WebSecureStorage();

export const mmkvStorage: StateStorage = {
  setItem: (name, value) => {
    return nativeStorage.set(name, value);
  },
  getItem: (name) => {
    const value = nativeStorage.getString(name);
    return value ?? null;
  },
  removeItem: (name) => {
    return nativeStorage.remove(name);
  },
};

export const expoStorage: StateStorage = {
  setItem: async (name, value) => {
    await webSecureStorage.save(name, value);
  },
  getItem: async (name) => {
    const value = await webSecureStorage.find(name);
    return value ?? null;
  },
  removeItem: async (name) => {
    await webSecureStorage.remove(name);
  },
};

export const zustandStorage = Platform.OS === 'web' ? expoStorage : mmkvStorage;

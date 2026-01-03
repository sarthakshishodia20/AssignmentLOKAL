import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV();

export const StorageKeys = {
  QUEUE: 'queue',
  CURRENT_INDEX: 'currentIndex',
  CURRENT_POSITION: 'currentPosition',
  SHUFFLE: 'shuffle',
  REPEAT: 'repeat',
  DOWNLOADS: 'downloads',
};

export const saveData = (key: string, value: any) => {
  try {
    storage.set(key, JSON.stringify(value));
  } catch (error) {
    console.error('Error saving data:', error);
  }
};

export const getData = (key: string) => {
  try {
    const data = storage.getString(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting data:', error);
    return null;
  }
};

export const removeData = (key: string) => {
  try {
    storage.delete(key);
  } catch (error) {
    console.error('Error removing data:', error);
  }
};

export const clearAll = () => {
  try {
    storage.clearAll();
  } catch (error) {
    console.error('Error clearing storage:', error);
  }
};

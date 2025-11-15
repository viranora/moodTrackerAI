import AsyncStorage from '@react-native-async-storage/async-storage';
import { Entry } from '../types'; 

const STORAGE_KEY = '@ai_assistant_entries';

export const getEntries = async (): Promise<Entry[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? (JSON.parse(jsonValue) as Entry[]) : [];
  } catch (e) {
    console.error("Failed to load entries.", e);
    return [];
  }
};

export const saveEntries = async (entries: Entry[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(entries);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (e) {
    console.error("Failed to save entries.", e);
  }
};
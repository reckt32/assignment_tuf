import AsyncStorage from '@react-native-async-storage/async-storage';
import { Category } from '../types';

const CATEGORIES_KEY = '@payu_categories';

export async function getCategories(): Promise<Category[] | null> {
  const data = await AsyncStorage.getItem(CATEGORIES_KEY);
  if (!data) return null;
  return JSON.parse(data) as Category[];
}

export async function saveCategories(categories: Category[]): Promise<void> {
  await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
}

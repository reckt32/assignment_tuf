import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeMode } from '../types';

const THEME_KEY = '@payu_theme';

export async function getTheme(): Promise<ThemeMode> {
  const data = await AsyncStorage.getItem(THEME_KEY);
  return (data as ThemeMode) || 'dark';
}

export async function saveTheme(theme: ThemeMode): Promise<void> {
  await AsyncStorage.setItem(THEME_KEY, theme);
}

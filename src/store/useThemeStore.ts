import { create } from 'zustand';
import { ThemeMode } from '../types';
import { darkColors, lightColors, ColorPalette } from '../constants/theme';
import * as themeService from '../services/themeService';

interface ThemeState {
  mode: ThemeMode;
  colors: ColorPalette;
  isLoaded: boolean;
  loadTheme: () => Promise<void>;
  toggleTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: 'dark',
  colors: darkColors,
  isLoaded: false,

  loadTheme: async () => {
    try {
      const mode = await themeService.getTheme();
      set({
        mode,
        colors: mode === 'dark' ? darkColors : lightColors,
        isLoaded: true,
      });
    } catch (error) {
      set({
        mode: 'dark',
        colors: darkColors,
        isLoaded: true,
      });
    }
  },

  toggleTheme: async () => {
    const newMode = get().mode === 'dark' ? 'light' : 'dark';
    try {
      await themeService.saveTheme(newMode);
      set({
        mode: newMode,
        colors: newMode === 'dark' ? darkColors : lightColors,
      });
    } catch (error) {
      // Keep the current theme if persistence fails.
    }
  },
}));

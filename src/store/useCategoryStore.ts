import { create } from 'zustand';
import { Category } from '../types';
import { DEFAULT_CATEGORIES } from '../constants/categories';
import * as categoryService from '../services/categoryService';

interface CategoryState {
  categories: Category[];
  isLoaded: boolean;
  error: string | null;
  loadCategories: () => Promise<void>;
  addCategory: (name: string, icon: string, color: string) => Promise<boolean>;
  getCategoryById: (id: string) => Category | undefined;
  clearError: () => void;
}

function generateId(): string {
  return 'cat_' + Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: DEFAULT_CATEGORIES,
  isLoaded: false,
  error: null,

  loadCategories: async () => {
    try {
      const stored = await categoryService.getCategories();
      if (stored && stored.length > 0) {
        set({ categories: stored, isLoaded: true, error: null });
      } else {
        await categoryService.saveCategories(DEFAULT_CATEGORIES);
        set({ categories: DEFAULT_CATEGORIES, isLoaded: true, error: null });
      }
    } catch (error) {
      set({
        categories: DEFAULT_CATEGORIES,
        isLoaded: true,
        error: 'Unable to load categories right now.',
      });
    }
  },

  addCategory: async (name, icon, color) => {
    const newCat: Category = { id: generateId(), name, icon, color, isCustom: true };
    const updated = [...get().categories, newCat];
    try {
      await categoryService.saveCategories(updated);
      set({ categories: updated, error: null });
      return true;
    } catch (error) {
      set({ error: 'Unable to save this category right now.' });
      return false;
    }
  },

  getCategoryById: (id) => {
    return get().categories.find((c) => c.id === id);
  },

  clearError: () => set({ error: null }),
}));

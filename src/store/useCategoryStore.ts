import { create } from 'zustand';
import { Category } from '../types';
import { DEFAULT_CATEGORIES } from '../constants/categories';
import * as categoryService from '../services/categoryService';

interface CategoryState {
  categories: Category[];
  isLoaded: boolean;
  loadCategories: () => Promise<void>;
  addCategory: (name: string, icon: string, color: string) => Promise<void>;
  getCategoryById: (id: string) => Category | undefined;
}

function generateId(): string {
  return 'cat_' + Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export const useCategoryStore = create<CategoryState>((set, get) => ({
  categories: DEFAULT_CATEGORIES,
  isLoaded: false,

  loadCategories: async () => {
    const stored = await categoryService.getCategories();
    if (stored && stored.length > 0) {
      set({ categories: stored, isLoaded: true });
    } else {
      await categoryService.saveCategories(DEFAULT_CATEGORIES);
      set({ categories: DEFAULT_CATEGORIES, isLoaded: true });
    }
  },

  addCategory: async (name, icon, color) => {
    const newCat: Category = { id: generateId(), name, icon, color, isCustom: true };
    const updated = [...get().categories, newCat];
    await categoryService.saveCategories(updated);
    set({ categories: updated });
  },

  getCategoryById: (id) => {
    return get().categories.find((c) => c.id === id);
  },
}));

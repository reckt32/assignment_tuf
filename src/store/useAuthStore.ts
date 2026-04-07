import { create } from 'zustand';
import { User } from '../types';
import * as authService from '../services/authService';

interface AuthState {
  user: User | null;
  isLoaded: boolean;
  error: string | null;
  loadUser: () => Promise<void>;
  signUp: (fullName: string, email: string, password: string) => Promise<boolean>;
  signIn: (email: string, password: string) => Promise<boolean>;
  updateProfile: (updates: Partial<Pick<User, 'fullName' | 'email' | 'password'>>) => Promise<void>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoaded: false,
  error: null,

  loadUser: async () => {
    const user = await authService.getUser();
    set({ user, isLoaded: true });
  },

  signUp: async (fullName, email, password) => {
    const users = await authService.getAllUsers();
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      set({ error: 'An account with this email already exists' });
      return false;
    }
    const newUser: User = { id: generateId(), fullName, email, password };
    await authService.saveAllUsers([...users, newUser]);
    await authService.saveUser(newUser);
    set({ user: newUser, error: null });
    return true;
  },

  signIn: async (email, password) => {
    const users = await authService.getAllUsers();
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      set({ error: 'Invalid email or password' });
      return false;
    }
    await authService.saveUser(found);
    set({ user: found, error: null });
    return true;
  },

  updateProfile: async (updates) => {
    const current = get().user;
    if (!current) return;
    const updated = { ...current, ...updates };
    await authService.saveUser(updated);
    const users = await authService.getAllUsers();
    const updatedUsers = users.map((u) => (u.id === updated.id ? updated : u));
    await authService.saveAllUsers(updatedUsers);
    set({ user: updated });
  },

  signOut: async () => {
    await authService.clearUser();
    set({ user: null });
  },

  clearError: () => set({ error: null }),
}));

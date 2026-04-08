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
  updateProfile: (updates: Partial<Pick<User, 'fullName' | 'email' | 'password'>>) => Promise<boolean>;
  signOut: () => Promise<boolean>;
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
    try {
      const user = await authService.getUser();
      set({ user, isLoaded: true, error: null });
    } catch (error) {
      set({ user: null, isLoaded: true, error: 'Unable to restore your session right now.' });
    }
  },

  signUp: async (fullName, email, password) => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const users = await authService.getAllUsers();
      const existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (existing) {
        set({ error: 'An account with this email already exists' });
        return false;
      }

      const newUser: User = { id: generateId(), fullName, email: email.trim(), password };
      await authService.saveAllUsers([...users, newUser]);
      await authService.saveUser(newUser);
      set({ user: newUser, error: null });
      return true;
    } catch (error) {
      set({ error: 'Unable to create your account right now.' });
      return false;
    }
  },

  signIn: async (email, password) => {
    try {
      const normalizedEmail = email.trim().toLowerCase();
      const users = await authService.getAllUsers();
      const found = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
      );
      if (!found) {
        set({ error: 'Invalid email or password' });
        return false;
      }

      await authService.saveUser(found);
      set({ user: found, error: null });
      return true;
    } catch (error) {
      set({ error: 'Unable to sign in right now.' });
      return false;
    }
  },

  updateProfile: async (updates) => {
    const current = get().user;
    if (!current) return false;

    try {
      const users = await authService.getAllUsers();
      const nextEmail = updates.email?.trim().toLowerCase();
      const emailTaken = nextEmail
        ? users.some((u) => u.id !== current.id && u.email.toLowerCase() === nextEmail)
        : false;

      if (emailTaken) {
        set({ error: 'An account with this email already exists' });
        return false;
      }

      const updated: User = {
        ...current,
        ...updates,
        email: updates.email?.trim() ?? current.email,
      };
      await authService.saveUser(updated);
      const updatedUsers = users.map((u) => (u.id === updated.id ? updated : u));
      await authService.saveAllUsers(updatedUsers);
      set({ user: updated, error: null });
      return true;
    } catch (error) {
      set({ error: 'Unable to update your profile right now.' });
      return false;
    }
  },

  signOut: async () => {
    try {
      await authService.clearUser();
      set({ user: null, error: null });
      return true;
    } catch (error) {
      set({ error: 'Unable to sign out right now.' });
      return false;
    }
  },

  clearError: () => set({ error: null }),
}));

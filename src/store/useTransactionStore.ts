import { create } from 'zustand';
import { Transaction } from '../types';
import * as transactionService from '../services/transactionService';

interface TransactionState {
  transactions: Transaction[];
  currentUserId: string | null;
  isLoaded: boolean;
  error: string | null;
  loadTransactions: (userId?: string | null) => Promise<void>;
  addTransaction: (
    amount: number,
    categoryId: string,
    date: string,
    note: string
  ) => Promise<boolean>;
  deleteTransaction: (id: string) => Promise<boolean>;
  getWeeklyTransactions: () => Transaction[];
  getMonthlyTransactions: () => Transaction[];
  clearError: () => void;
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

function isThisWeek(dateStr: string): boolean {
  const date = new Date(dateStr);
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);
  const endOfWeek = new Date(startOfWeek);
  endOfWeek.setDate(startOfWeek.getDate() + 7);
  return date >= startOfWeek && date < endOfWeek;
}

function isThisMonth(dateStr: string): boolean {
  const date = new Date(dateStr);
  const now = new Date();
  return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
}

export const useTransactionStore = create<TransactionState>((set, get) => ({
  transactions: [],
  currentUserId: null,
  isLoaded: false,
  error: null,

  loadTransactions: async (userId) => {
    if (!userId) {
      set({ transactions: [], currentUserId: null, error: null, isLoaded: true });
      return;
    }

    try {
      const transactions = await transactionService.getTransactions(userId);
      set({ transactions, currentUserId: userId, error: null, isLoaded: true });
    } catch (error) {
      set({
        transactions: [],
        currentUserId: userId,
        error: 'Unable to load your transactions right now.',
        isLoaded: true,
      });
    }
  },

  addTransaction: async (amount, categoryId, date, note) => {
    const currentUserId = get().currentUserId;
    if (!currentUserId) {
      set({ error: 'You need to be signed in to save a transaction.' });
      return false;
    }

    const newTransaction: Transaction = {
      id: generateId(),
      amount,
      categoryId,
      date,
      note,
    };
    const updated = [newTransaction, ...get().transactions];
    try {
      await transactionService.saveTransactions(currentUserId, updated);
      set({ transactions: updated, error: null });
      return true;
    } catch (error) {
      set({ error: 'Unable to save this transaction. Please try again.' });
      return false;
    }
  },

  deleteTransaction: async (id) => {
    const currentUserId = get().currentUserId;
    if (!currentUserId) {
      set({ error: 'You need to be signed in to delete a transaction.' });
      return false;
    }

    const updated = get().transactions.filter((t) => t.id !== id);
    try {
      await transactionService.saveTransactions(currentUserId, updated);
      set({ transactions: updated, error: null });
      return true;
    } catch (error) {
      set({ error: 'Unable to delete this transaction. Please try again.' });
      return false;
    }
  },

  getWeeklyTransactions: () => {
    return get().transactions.filter((t) => isThisWeek(t.date));
  },

  getMonthlyTransactions: () => {
    return get().transactions.filter((t) => isThisMonth(t.date));
  },

  clearError: () => set({ error: null }),
}));

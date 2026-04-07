import { create } from 'zustand';
import { Transaction, TransactionType } from '../types';
import * as transactionService from '../services/transactionService';

interface TransactionState {
  transactions: Transaction[];
  isLoaded: boolean;
  loadTransactions: () => Promise<void>;
  addTransaction: (
    amount: number,
    type: TransactionType,
    categoryId: string,
    date: string,
    note: string
  ) => Promise<void>;
  deleteTransaction: (id: string) => Promise<void>;
  getWeeklyTransactions: () => Transaction[];
  getMonthlyTransactions: () => Transaction[];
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
  isLoaded: false,

  loadTransactions: async () => {
    const transactions = await transactionService.getTransactions();
    set({ transactions, isLoaded: true });
  },

  addTransaction: async (amount, type, categoryId, date, note) => {
    const newTransaction: Transaction = {
      id: generateId(),
      amount,
      type,
      categoryId,
      date,
      note,
    };
    const updated = [newTransaction, ...get().transactions];
    await transactionService.saveTransactions(updated);
    set({ transactions: updated });
  },

  deleteTransaction: async (id) => {
    const updated = get().transactions.filter((t) => t.id !== id);
    await transactionService.saveTransactions(updated);
    set({ transactions: updated });
  },

  getWeeklyTransactions: () => {
    return get().transactions.filter((t) => isThisWeek(t.date));
  },

  getMonthlyTransactions: () => {
    return get().transactions.filter((t) => isThisMonth(t.date));
  },
}));

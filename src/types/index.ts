export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
}

export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string;
  note: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  isCustom: boolean;
}

export interface MonthlyStats {
  totalIncome: number;
  totalExpenses: number;
  netBalance: number;
}

export type ThemeMode = 'dark' | 'light';

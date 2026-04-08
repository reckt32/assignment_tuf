export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
}

export interface Transaction {
  id: string;
  amount: number;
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
  totalExpenses: number;
  netBalance: number;
}

export type ThemeMode = 'dark' | 'light';

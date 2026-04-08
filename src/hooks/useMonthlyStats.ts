import { useTransactionStore } from '../store/useTransactionStore';
import { MonthlyStats } from '../types';

export function useMonthlyStats(): MonthlyStats {
  const transactions = useTransactionStore((s) => s.transactions);
  const now = new Date();
  const monthTransactions = transactions.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  const totalExpenses = monthTransactions.reduce((sum, t) => sum + t.amount, 0);

  return {
    totalExpenses,
    netBalance: -totalExpenses,
  };
}

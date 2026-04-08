import AsyncStorage from '@react-native-async-storage/async-storage';
import { Transaction } from '../types';

function getTransactionsKey(userId: string): string {
  return `@payu_transactions:${userId}`;
}

export async function getTransactions(userId: string): Promise<Transaction[]> {
  const data = await AsyncStorage.getItem(getTransactionsKey(userId));
  if (!data) return [];
  return JSON.parse(data) as Transaction[];
}

export async function saveTransactions(userId: string, transactions: Transaction[]): Promise<void> {
  await AsyncStorage.setItem(getTransactionsKey(userId), JSON.stringify(transactions));
}

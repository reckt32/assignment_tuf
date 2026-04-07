import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

const USER_KEY = '@payu_user';

export async function getUser(): Promise<User | null> {
  const data = await AsyncStorage.getItem(USER_KEY);
  if (!data) return null;
  return JSON.parse(data) as User;
}

export async function saveUser(user: User): Promise<void> {
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
}

export async function clearUser(): Promise<void> {
  await AsyncStorage.removeItem(USER_KEY);
}

export async function getAllUsers(): Promise<User[]> {
  const data = await AsyncStorage.getItem('@payu_users');
  if (!data) return [];
  return JSON.parse(data) as User[];
}

export async function saveAllUsers(users: User[]): Promise<void> {
  await AsyncStorage.setItem('@payu_users', JSON.stringify(users));
}

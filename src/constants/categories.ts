import { Category } from '../types';

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'food', name: 'Food', icon: 'food', color: '#FF6B6B', isCustom: false },
  { id: 'travel', name: 'Travel', icon: 'airplane', color: '#4ECDC4', isCustom: false },
  { id: 'shopping', name: 'Shopping', icon: 'cart', color: '#FFE66D', isCustom: false },
  { id: 'entertainment', name: 'Entertainment', icon: 'movie-open', color: '#A78BFA', isCustom: false },
  { id: 'bills', name: 'Bills', icon: 'file-document', color: '#F97316', isCustom: false },
  { id: 'health', name: 'Health', icon: 'heart-pulse', color: '#EC4899', isCustom: false },
  { id: 'education', name: 'Education', icon: 'school', color: '#3B82F6', isCustom: false },
  { id: 'salary', name: 'Salary', icon: 'cash-multiple', color: '#10B981', isCustom: false },
  { id: 'investment', name: 'Investment', icon: 'trending-up', color: '#8B5CF6', isCustom: false },
  { id: 'rent', name: 'Rent', icon: 'home', color: '#F59E0B', isCustom: false },
  { id: 'other', name: 'Other', icon: 'dots-horizontal', color: '#6B7280', isCustom: false },
];

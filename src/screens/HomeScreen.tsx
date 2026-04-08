import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { useTransactionStore } from '../store/useTransactionStore';
import EmptyState from '../components/EmptyState';
import TransactionItem from '../components/TransactionItem';
import DebitCard from '../components/DebitCard';
import AppHeader from '../components/AppHeader';
import { typography, spacing } from '../constants/theme';
import { HomeScreenProps } from '../navigation/types';

export default function HomeScreen({}: HomeScreenProps) {
  const { colors, mode } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const { deleteTransaction, getWeeklyTransactions, getMonthlyTransactions } = useTransactionStore();
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');

  const displayedTransactions = period === 'weekly' ? getWeeklyTransactions() : getMonthlyTransactions();

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <AppHeader screenTitle="Home" />

      <View style={styles.greetingBlock}>
        <Text style={[typography.h1, { fontSize: 20, fontWeight: '600', color: colors.textMain, letterSpacing: -0.45 }]}>
          Hey, {user?.fullName?.split(' ')[0] || 'Alex'}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, letterSpacing: -0.31 }]}>
          Add your yesterday's expense
        </Text>
      </View>

      <DebitCard />

      <View style={styles.expensesContainer}>
        <View style={styles.expensesHeader}>
          <Text style={[typography.h2, { color: colors.textMain, letterSpacing: -0.31, fontSize: 18, fontWeight: '600' }]}>
            Your expenses
          </Text>
          <View style={[styles.tabList, { backgroundColor: colors.tabListBg }]}>
            <TouchableOpacity 
              onPress={() => setPeriod('weekly')}
              style={[styles.tabButton, period === 'weekly' && styles.tabActive, period === 'weekly' && { backgroundColor: colors.textMain }]}
            >
              <Text style={[typography.label, { color: period === 'weekly' ? colors.textInverse : colors.textSecondary, fontWeight: '500' }]}>Weekly</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              onPress={() => setPeriod('monthly')}
              style={[styles.tabButton, period === 'monthly' && styles.tabActive, period === 'monthly' && { backgroundColor: colors.textMain }]}
            >
              <Text style={[typography.label, { color: period === 'monthly' ? colors.textInverse : colors.textSecondary, fontWeight: '500' }]}>Monthly</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );

  const renderFooter = () => (
    <View style={{ paddingBottom: spacing.xxl }} />
  );

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      {mode === 'dark' && (
        <LinearGradient
          colors={[colors.appBgGradientStart, colors.appBgGradientEnd]}
          style={StyleSheet.absoluteFillObject}
        />
      )}
      <FlatList
        data={displayedTransactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={{ paddingHorizontal: spacing.lg }}>
            <TransactionItem transaction={item} index={index} onDelete={deleteTransaction} />
          </View>
        )}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={
          <View style={{ paddingHorizontal: spacing.lg }}>
            <EmptyState
              icon="wallet-outline"
              title="No expenses yet"
              message="Add your first expense to start tracking this week's spending."
            />
          </View>
        }
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  headerContainer: { paddingBottom: spacing.sm },
  listContent: { paddingBottom: 40 },
  greetingBlock: { paddingHorizontal: spacing.lg, marginVertical: spacing.md, paddingBottom: spacing.md },
  expensesContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  expensesHeader: {
    flexDirection: 'column',
    gap: spacing.md,
  },
  tabList: {
    flexDirection: 'row',
    borderRadius: 16,
    height: 34,
    padding: 3,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  tabActive: {},
});

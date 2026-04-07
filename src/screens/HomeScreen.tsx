import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { useTransactionStore } from '../store/useTransactionStore';
import { useMonthlyStats } from '../hooks/useMonthlyStats';
import TransactionItem from '../components/TransactionItem';
import ThemeToggle from '../components/ThemeToggle';
import DebitCard from '../components/DebitCard';
import { typography, spacing, radius, borders } from '../constants/theme';
import { HomeScreenProps } from '../navigation/types';

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { colors, mode } = useThemeStore();
  const user = useAuthStore((s) => s.user);
  const { transactions, deleteTransaction, getWeeklyTransactions, getMonthlyTransactions } = useTransactionStore();
  const [period, setPeriod] = useState<'weekly' | 'monthly'>('weekly');

  const displayedTransactions = period === 'weekly' ? getWeeklyTransactions() : getMonthlyTransactions();

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={[styles.topBar, mode === 'light' && { backgroundColor: colors.background }]}>
        <View style={styles.topBarLeft}>
          <View style={[styles.miniLogo, { backgroundColor: colors.accent }]}>
            <Text style={{ fontSize: 16, fontWeight: '700', color: colors.textInverse }}>P</Text>
          </View>
          <Text style={[typography.body, { fontWeight: '600', color: colors.textMain }]}>PayU</Text>
        </View>
        <View style={styles.topBarRight}>
          <ThemeToggle />
          <View style={styles.bellBtn}>
            <MaterialCommunityIcons name="bell-outline" size={24} color={colors.textMain} />
            <View style={styles.badge}>
              <Text style={styles.badgeText}>2</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.greetingBlock}>
        <Text style={[typography.h1, { fontSize: 20, fontWeight: '600', color: colors.textMain, letterSpacing: -0.45 }]}>
          Hey, {user?.fullName?.split(' ')[0] || 'Alex'}
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, letterSpacing: -0.31 }]}>
          Add your yesterday's expense
        </Text>
      </View>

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
    <View style={{ paddingBottom: spacing.xxl }}>
      <DebitCard />
    </View>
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
        ListFooterComponent={renderFooter}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: colors.textMain }]}
        onPress={() => navigation.navigate('AddTransaction')}
      >
        <MaterialCommunityIcons name="plus" size={28} color={colors.textInverse} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  headerContainer: { paddingBottom: spacing.sm },
  listContent: { paddingBottom: 40 },
  topBar: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingHorizontal: spacing.lg, 
    paddingVertical: spacing.md 
  },
  topBarLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  miniLogo: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  topBarRight: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  bellBtn: { position: 'relative' },
  badge: { 
    position: 'absolute', 
    top: -4, 
    right: -4, 
    width: 20, 
    height: 20, 
    backgroundColor: '#d53436', 
    borderRadius: 10, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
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
    borderRadius: 14,
    height: 36,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  tabActive: {},
  fab: { 
    position: 'absolute', 
    right: spacing.xl, 
    bottom: 40, 
    width: 56, 
    height: 56, 
    borderRadius: 28, 
    alignItems: 'center', 
    justifyContent: 'center', 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 6,
    elevation: 4
  },
});

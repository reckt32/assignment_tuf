import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import CreditGauge from '../components/CreditGauge';
import SpendingChart from '../components/SpendingChart';
import GradientCard from '../components/GradientCard';
import AppHeader from '../components/AppHeader';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { typography, spacing } from '../constants/theme';

const CURRENCIES = [
  { code: 'CAD', name: 'Canadian Dollar', enabled: false, flag: '🇨🇦' },
  { code: 'USD', name: 'US Dollar', enabled: false, flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', enabled: false, flag: '🇪🇺' },
];

export default function BalancesScreen() {
  const { colors } = useThemeStore();

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
        <AppHeader screenTitle="Balances" />

        {/* Your Balances Heading */}
        <View style={styles.greetingBlock}>
          <Text style={[typography.h1, { fontSize: 20, fontWeight: '600', letterSpacing: -0.45, color: colors.textMain }]}>
            Your Balances
          </Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, letterSpacing: -0.31 }]}>
            Manage your multi-currency accounts
          </Text>
        </View>

        {/* Donut Semi-Circle Chart (Total Balance representation) */}
        <CreditGauge />

        {/* Available Currencies */}
        <View style={styles.sectionHeader}>
          <Text style={[typography.h1, { fontSize: 20, fontWeight: '600', color: colors.textMain, letterSpacing: -0.45 }]}>
            Available Currencies
          </Text>
        </View>

        {/* Currency List */}
        {CURRENCIES.map((currency) => (
          <GradientCard
            key={currency.code}
            style={styles.currencyCard}
          >
            <Text style={styles.currencyFlag}>{currency.flag}</Text>

            <View style={styles.currencyInfo}>
              <Text style={[typography.body, { fontWeight: '600', color: colors.textMain }]}>{currency.code}</Text>
              <Text style={[typography.label, { color: colors.textSecondary, marginTop: 2 }]}>{currency.name}</Text>
            </View>

            <MaterialCommunityIcons name="star-outline" size={20} color={colors.textSecondary} style={{ marginRight: spacing.md }} />

            <View style={[styles.enableBtn, { backgroundColor: colors.cardAlt }]}>
              <MaterialCommunityIcons name="plus" size={14} color={colors.textMain} />
              <Text style={[typography.body, { fontSize: 13, fontWeight: '500', color: colors.textMain }]}>
                Enable
              </Text>
            </View>
          </GradientCard>
        ))}

        {/* Margin Stats via GradientCard */}
        <GradientCard style={styles.gradientCard}>
          <SpendingChart />
          <View style={styles.marginInfo}>
            <Text style={{ fontFamily: 'Inter-Medium', fontSize: 12, color: colors.textMuted }}>
              Current margin: April Spendings
            </Text>
            <View style={styles.marginAmountRow}>
              <Text style={[typography.h1, { color: colors.textMain, fontSize: 24, fontWeight: '600' }]}>$350.00</Text>
              <Text style={[typography.h1, { color: colors.textSecondary, fontSize: 24, marginHorizontal: spacing.sm, fontWeight: '600' }]}>/</Text>
              <Text style={[typography.h1, { color: colors.textSecondary, fontSize: 24, fontWeight: '600' }]}>$640.00</Text>
            </View>
          </View>
        </GradientCard>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingBottom: 140 },
  greetingBlock: { paddingHorizontal: spacing.xl, marginTop: spacing.xl, marginBottom: spacing.sm },
  sectionHeader: {
    paddingHorizontal: spacing.xl,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  gradientCard: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  marginInfo: {
    marginTop: spacing.md,
  },
  marginAmountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing.xs,
  },
  currencyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: spacing.xl,
    paddingVertical: 18,
    paddingHorizontal: spacing.lg,
    borderRadius: 14,
    marginBottom: spacing.sm,
  },
  currencyFlag: {
    fontSize: 22,
  },
  currencyInfo: { 
    flex: 1, 
    marginLeft: spacing.md 
  },
  enableBtn: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

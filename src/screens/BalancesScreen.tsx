import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import CreditGauge from '../components/CreditGauge';
import SpendingChart from '../components/SpendingChart';
import GradientCard from '../components/GradientCard';
import ThemeToggle from '../components/ThemeToggle';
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
        <View style={[styles.topBar, { backgroundColor: colors.overlay, borderBottomColor: colors.border }]}>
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
            <Text style={[typography.label, { fontSize: 12, lineHeight: 16, color: colors.textMuted }]}>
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
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    height: 68.5,
    borderBottomWidth: 1,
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
    justifyContent: 'center',
  },
  badgeText: { color: '#FFF', fontSize: 10, fontWeight: '700' },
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

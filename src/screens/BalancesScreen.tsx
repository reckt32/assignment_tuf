import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { useMonthlyStats } from '../hooks/useMonthlyStats';
import CreditGauge from '../components/CreditGauge';
import SpendingChart from '../components/SpendingChart';
import ThemeToggle from '../components/ThemeToggle';
import { formatCurrency } from '../utils/formatters';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { typography, spacing, radius, borders } from '../constants/theme';

const CURRENCIES = [
  { code: 'CAD', name: 'Canadian Dollar', enabled: true },
  { code: 'USD', name: 'US Dollar', enabled: false },
  { code: 'EUR', name: 'Euro', enabled: false },
];

export default function BalancesScreen() {
  const { colors, mode } = useThemeStore();
  const stats = useMonthlyStats();

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      {mode === 'dark' && (
        <LinearGradient
          colors={[colors.appBgGradientStart, colors.appBgGradientEnd]}
          style={StyleSheet.absoluteFillObject}
        />
      )}
      <ScrollView style={styles.flex} contentContainerStyle={styles.content}>
      {/* Top Bar identical to Home Header */}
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
        <Text style={[typography.h1, { fontSize: 20, fontWeight: '600', letterSpacing: -0.45, color: colors.textMain }]}>
          Your Balances
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, letterSpacing: -0.31 }]}>
          Manage your multi-currency accounts
        </Text>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: borders.thin }]}>
        <View style={styles.marginInfo}>
          <Text style={[typography.label, { color: colors.textSecondary }]}>Current margin: April Spendings</Text>
          <View style={styles.marginAmountRow}>
            <Text style={[typography.h1, { color: colors.textMain, fontSize: 24 }]}>$350.00</Text>
            <Text style={[typography.h1, { color: colors.textSecondary, fontSize: 24, marginHorizontal: spacing.sm }]}>/</Text>
            <Text style={[typography.h1, { color: colors.textSecondary, fontSize: 24 }]}>$640.00</Text>
          </View>
        </View>
        <SpendingChart />
      </View>

      <View style={[styles.section, styles.creditScoreSection, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: borders.thin }]}>
        <CreditGauge score={660} />
        <View style={styles.creditScoreInfo}>
          <Text style={[typography.body, { fontWeight: '600', color: colors.textMain }]}>Your Credit Score is average</Text>
          <Text style={[typography.label, { color: colors.textSecondary, marginTop: spacing.sm }]}>Last Check on 21 Apr</Text>
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: borders.thin }]}>
        <Text style={[typography.body, { fontWeight: '600', color: colors.textMain, marginBottom: spacing.md }]}>Available Currencies</Text>
        {CURRENCIES.map((cur) => (
          <View key={cur.code} style={[styles.currencyRow, { borderBottomColor: colors.border }]}>
            <View style={[styles.currencyIcon, { backgroundColor: colors.inputBg, borderColor: colors.border, borderWidth: borders.thin }]}>
              {cur.code === 'CAD' ? <Text>🇨🇦</Text> : <MaterialCommunityIcons name="currency-usd" size={20} color={colors.accent} />}
            </View>
            <View style={styles.currencyInfo}>
              <Text style={[typography.body, { fontWeight: '600', color: colors.textMain }]}>{cur.code}</Text>
              <Text style={[typography.label, { color: colors.textSecondary, marginTop: 2 }]}>{cur.name}</Text>
            </View>
            <Switch
              value={cur.enabled}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor={colors.textInverse}
            />
            <Text style={[typography.label, { color: colors.textSecondary, marginLeft: spacing.sm, fontWeight: '500' }]}>
              {cur.enabled ? 'Enabled' : 'Enable'}
            </Text>
          </View>
        ))}
      </View>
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
    paddingHorizontal: spacing.lg, 
    paddingVertical: spacing.md, 
    backgroundColor: 'rgba(10, 10, 10, 0.6)' 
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
  greetingBlock: { paddingHorizontal: spacing.lg, marginVertical: spacing.md, paddingBottom: spacing.sm },
  section: { 
    marginHorizontal: spacing.lg, 
    borderRadius: radius.card, 
    padding: spacing.lg, 
    marginBottom: spacing.xl 
  },
  marginInfo: {
    marginBottom: spacing.lg,
  },
  marginAmountRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginTop: spacing.xs,
  },
  creditScoreSection: {
    alignItems: 'center',
    gap: spacing.lg,
  },
  creditScoreInfo: {
    alignItems: 'center',
  },
  currencyRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingVertical: spacing.md, 
    borderBottomWidth: 1 
  },
  currencyIcon: { 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  currencyInfo: { flex: 1, marginLeft: spacing.md },
});

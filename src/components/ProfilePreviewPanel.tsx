import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { formatCurrency } from '../utils/formatters';
import { spacing, typography } from '../constants/theme';

interface ProfilePreviewPanelProps {
  totalExpenses: number;
  email: string;
  balance: number;
}

export default function ProfilePreviewPanel({
  totalExpenses,
  email,
  balance,
}: ProfilePreviewPanelProps) {
  const colors = useThemeStore((s) => s.colors);

  return (
    <View style={styles.previewPanel}>
      <View style={styles.infoRow}>
        <Text style={[typography.body, { fontWeight: '500', color: colors.textSecondary }]}>
          Total spendings: <Text style={{ color: colors.textMain, fontWeight: '700' }}>{formatCurrency(totalExpenses)}</Text>
        </Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={[typography.body, { fontWeight: '500', color: colors.textSecondary }]}>
          Email : <Text style={{ color: colors.textMain, fontWeight: '700' }}>{email || 'N/A'}</Text>
        </Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={[typography.body, { fontWeight: '500', color: colors.textSecondary }]}>
          Balance : <Text style={{ color: colors.textMain, fontWeight: '700' }}>{formatCurrency(balance)}</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  previewPanel: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  infoRow: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
});

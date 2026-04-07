import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { useTransactionStore } from '../store/useTransactionStore';
import FormInput from '../components/FormInput';
import AnimatedButton from '../components/AnimatedButton';
import CategoryPicker from '../components/CategoryPicker';
import { validateAmount } from '../utils/validation';
import { TransactionType } from '../types';
import { fontSize, spacing, borderRadius } from '../constants/typography';
import { AddTransactionScreenProps } from '../navigation/types';

export default function AddTransactionScreen({ navigation }: AddTransactionScreenProps) {
  const colors = useThemeStore((s) => s.colors);
  const addTransaction = useTransactionStore((s) => s.addTransaction);
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [amountError, setAmountError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const err = validateAmount(amount);
    setAmountError(err);
    if (err) return;

    setLoading(true);
    await addTransaction(parseFloat(amount), type, categoryId, date, note.trim());
    setLoading(false);
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={[styles.title, { color: colors.text }]}>Add Transaction</Text>

        <View style={styles.typeToggle}>
          {(['expense', 'income'] as const).map((t) => (
            <TouchableOpacity
              key={t}
              onPress={() => setType(t)}
              style={[
                styles.typeBtn,
                type === t
                  ? { backgroundColor: t === 'expense' ? colors.error : colors.success }
                  : { backgroundColor: colors.card },
              ]}
            >
              <Text style={[styles.typeText, { color: type === t ? '#FFF' : colors.textSecondary }]}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <FormInput
          label="Amount"
          placeholder="0.00"
          value={amount}
          onChangeText={setAmount}
          error={amountError}
          keyboardType="decimal-pad"
        />

        <CategoryPicker selectedId={categoryId} onSelect={setCategoryId} />

        <FormInput
          label="Date (YYYY-MM-DD)"
          placeholder="2025-01-15"
          value={date}
          onChangeText={setDate}
        />

        <FormInput
          label="Note (optional)"
          placeholder="What was this for?"
          value={note}
          onChangeText={setNote}
        />

        <AnimatedButton
          title="Save Transaction"
          onPress={handleSubmit}
          disabled={loading}
          style={{ marginTop: spacing.lg }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { flexGrow: 1, padding: spacing.xl, paddingTop: spacing.xxxl },
  title: { fontSize: fontSize.xxl, fontWeight: '700', marginBottom: spacing.xl },
  typeToggle: { flexDirection: 'row', marginBottom: spacing.xl, gap: spacing.sm },
  typeBtn: { flex: 1, paddingVertical: spacing.md, borderRadius: borderRadius.full, alignItems: 'center' },
  typeText: { fontSize: fontSize.lg, fontWeight: '600' },
});

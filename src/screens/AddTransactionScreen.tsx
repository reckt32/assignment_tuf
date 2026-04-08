import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import { useTransactionStore } from '../store/useTransactionStore';
import FormInput from '../components/FormInput';
import AnimatedButton from '../components/AnimatedButton';
import CategoryPicker from '../components/CategoryPicker';
import { validateAmount, validateDate } from '../utils/validation';
import { fontSize, spacing } from '../constants/typography';
import { AddTransactionScreenProps } from '../navigation/types';

export default function AddTransactionScreen({ navigation }: AddTransactionScreenProps) {
  const colors = useThemeStore((s) => s.colors);
  const { addTransaction, error: saveError, clearError } = useTransactionStore();
  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('food');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [amountError, setAmountError] = useState<string | null>(null);
  const [dateError, setDateError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const nextAmountError = validateAmount(amount);
    const nextDateError = validateDate(date);
    setAmountError(nextAmountError);
    setDateError(nextDateError);
    if (nextAmountError || nextDateError) return;

    clearError();
    setLoading(true);
    const saved = await addTransaction(parseFloat(amount), categoryId, date.trim(), note.trim());
    setLoading(false);
    if (saved) navigation.goBack();
  };

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={[styles.screenTitle, { color: colors.textSecondary }]}>Add Transaction</Text>
        <Text style={[styles.title, { color: colors.text }]}>Add Transaction</Text>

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
          error={dateError}
        />

        <FormInput
          label="Note (optional)"
          placeholder="What was this for?"
          value={note}
          onChangeText={setNote}
          maxLength={120}
        />

        {saveError ? <Text style={[styles.submitError, { color: colors.error }]}>{saveError}</Text> : null}

        <AnimatedButton
          variant="solid"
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
  screenTitle: { fontSize: fontSize.md, marginBottom: spacing.sm },
  title: { fontSize: fontSize.xxl, fontWeight: '700', marginBottom: spacing.xl },
  submitError: { fontSize: fontSize.sm, marginTop: spacing.md, textAlign: 'center' },
});

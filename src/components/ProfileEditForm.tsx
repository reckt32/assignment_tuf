import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import FormInput from './FormInput';
import AnimatedButton from './AnimatedButton';
import ThemeToggle from './ThemeToggle';
import { radius, spacing, typography } from '../constants/theme';

interface ProfileEditFormProps {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  errors: Record<string, string | null>;
  authError: string | null;
  saving: boolean;
  onFullNameChange: (value: string) => void;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  onConfirmPasswordChange: (value: string) => void;
  onSubmit: () => void;
  onSignOut: () => void;
}

export default function ProfileEditForm(props: ProfileEditFormProps) {
  const colors = useThemeStore((s) => s.colors);

  return (
    <View style={styles.container}>
      <FormInput label="Full Name" value={props.fullName} onChangeText={props.onFullNameChange} error={props.errors.fullName} placeholder="Enter your full name" />
      <FormInput label="Email" value={props.email} onChangeText={props.onEmailChange} error={props.errors.email} placeholder="Enter your email" keyboardType="email-address" />
      <FormInput label="Password" value={props.password} onChangeText={props.onPasswordChange} error={props.errors.password} placeholder="Create a password" isPassword />
      <FormInput label="Confirm Password" value={props.confirmPassword} onChangeText={props.onConfirmPasswordChange} error={props.errors.confirmPassword} placeholder="Confirm your password" isPassword />

      <View style={[styles.themeRow, { backgroundColor: colors.cardAlt }]}>
        <Text style={[typography.body, { color: colors.textMain, fontWeight: '500' }]}>Theme</Text>
        <ThemeToggle />
      </View>

      {props.authError ? <Text style={[styles.error, { color: colors.error }]}>{props.authError}</Text> : null}

      <AnimatedButton variant="solid" title="Update Details" onPress={props.onSubmit} disabled={props.saving} />

      <TouchableOpacity
        onPress={props.onSignOut}
        style={[styles.signOutBtn, { backgroundColor: colors.cardAlt }]}
      >
        <Text style={[typography.body, { color: colors.error, fontWeight: '600' }]}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  themeRow: {
    marginBottom: spacing.lg,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  error: {
    fontSize: 12,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  signOutBtn: {
    marginTop: spacing.xxl,
    paddingVertical: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
    marginHorizontal: spacing.sm,
  },
});

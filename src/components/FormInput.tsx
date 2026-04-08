import React from 'react';
import { View, TextInput, Text, StyleSheet, TouchableOpacity, TextInputProps } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';
import { typography, spacing, radius, borders } from '../constants/theme';

interface FormInputProps extends TextInputProps {
  label: string;
  error?: string | null;
  isPassword?: boolean;
}

export default function FormInput({ label, error, isPassword, ...props }: FormInputProps) {
  const colors = useThemeStore((s) => s.colors);
  const [showPassword, setShowPassword] = React.useState(false);

  return (
    <View style={styles.container}>
      <Text style={[styles.label, typography.label, { color: colors.textMain }]}>{label}</Text>
      <View style={[styles.inputWrapper, { backgroundColor: colors.inputBg, borderColor: error ? colors.error : colors.border }]}>
        <TextInput
          style={[styles.input, typography.body, { color: colors.textMain }]}
          placeholderTextColor={colors.textSecondary}
          secureTextEntry={isPassword && !showPassword}
          autoCapitalize={props.keyboardType === 'email-address' || isPassword ? 'none' : 'sentences'}
          {...props}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeBtn}>
            <MaterialCommunityIcons
              name={showPassword ? 'eye-off' : 'eye'}
              size={20}
              color={colors.textSecondary}
            />
          </TouchableOpacity>
        )}
      </View>
      {error ? <Text style={[styles.error, { color: colors.error }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: spacing.md },
  label: { marginBottom: spacing.sm },
  inputWrapper: {
    height: 36,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: borders.thin,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
  },
  input: {
    flex: 1,
    height: '100%',
    paddingVertical: 0,
  },
  eyeBtn: { paddingLeft: spacing.sm },
  error: { fontSize: 12, marginTop: spacing.xs },
});

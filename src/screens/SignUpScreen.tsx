import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import ThemeToggle from '../components/ThemeToggle';
import { useAuthStore } from '../store/useAuthStore';
import FormInput from '../components/FormInput';
import AnimatedButton from '../components/AnimatedButton';
import { validateEmail, validatePassword, validateConfirmPassword, validateFullName } from '../utils/validation';
import { typography, radius, borders, spacing } from '../constants/theme';
import { SignUpScreenProps } from '../navigation/types';
import { LinearGradient } from 'expo-linear-gradient';

export default function SignUpScreen({ navigation }: SignUpScreenProps) {
  const colors = useThemeStore((s) => s.colors);
  const { signUp, error, clearError } = useAuthStore();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    const fieldErrors = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(password, confirmPassword),
    };
    setErrors(fieldErrors);
    if (Object.values(fieldErrors).some(Boolean)) return;

    setLoading(true);
    clearError();
    await signUp(fullName.trim(), email.trim(), password);
    setLoading(false);
  };

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <LinearGradient 
        colors={[colors.appBgGradientStart, colors.appBgGradientEnd]} 
        style={styles.flex}
        start={{ x: 0.5, y: 0.5 }}
        end={{ x: -0.25, y: 0.25 }}
      >
        <View style={styles.themeToggleContainer}>
          <ThemeToggle />
        </View>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
            <View style={styles.mainContainer}>
              <Text style={[styles.screenTitle, { color: colors.textSecondary }]}>Sign Up</Text>
              
              <View style={styles.headerGroup}>
                <View style={[styles.logoContainer, { backgroundColor: colors.accent }]}>
                  <Text style={[typography.logo, { color: colors.textInverse }]}>P</Text>
                </View>
                <Text style={[typography.h1, { color: colors.textMain, marginTop: 12 }]}>Welcome to PayU</Text>
                <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, textAlign: 'center' }]}>
                  Send money globally with the real exchange rate
                </Text>
              </View>

              <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.cardHeader}>
                  <Text style={[typography.cardTitle, { color: colors.textMain }]}>Get started</Text>
                  <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4 }]}>
                    Sign in to your account or create a new one
                  </Text>
                </View>

                <View style={[styles.tabList, { backgroundColor: colors.tabListBg }]}>
                  <TouchableOpacity 
                    style={styles.tabInactive} 
                    onPress={() => navigation.navigate('SignIn')}
                  >
                    <Text style={[typography.buttonText, { color: colors.textSecondary }]}>Sign In</Text>
                  </TouchableOpacity>
                  <View style={[styles.tabActive, { backgroundColor: colors.tabActiveBg, borderColor: colors.border }]}>
                    <Text style={[typography.buttonText, { color: colors.textInverse }]}>Sign Up</Text>
                  </View>
                </View>

                <View style={styles.tabPanel}>
                  <FormInput label="Full Name" placeholder="Enter your full name" value={fullName} onChangeText={setFullName} error={errors.fullName} />
                  <FormInput label="Email" placeholder="Enter your email" value={email} onChangeText={setEmail} error={errors.email} keyboardType="email-address" />
                  <FormInput label="Password" placeholder="Create a password" value={password} onChangeText={setPassword} error={errors.password} isPassword />
                  <FormInput label="Confirm Password" placeholder="Confirm your password" value={confirmPassword} onChangeText={setConfirmPassword} error={errors.confirmPassword} isPassword />

                  {error ? <Text style={[styles.authError, { color: colors.error }]}>{error}</Text> : null}

                  <AnimatedButton title="Create Account" onPress={handleSignUp} disabled={loading} variant="primary" style={{ marginTop: 16 }} />
                </View>
              </View>

            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scrollContainer: { 
    flexGrow: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 32,
  },
  mainContainer: {
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  screenTitle: {
    alignSelf: 'flex-start',
    fontSize: 14,
    marginBottom: spacing.xl,
  },
  headerGroup: { 
    alignItems: 'center', 
    marginBottom: 32,
  },
  logoContainer: { 
    width: 64, 
    height: 64, 
    borderRadius: radius.logo, 
    alignItems: 'center', 
    justifyContent: 'center', 
  },
  card: {
    width: '100%',
    borderRadius: radius.card,
    borderWidth: borders.thin,
    padding: 24,
  },
  cardHeader: {
    marginBottom: 24,
  },
  tabList: { 
    flexDirection: 'row', 
    marginBottom: 24,
    height: 36,
    borderRadius: radius.card,
    padding: 2,
  },
  tabActive: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center',
    borderRadius: radius.card,
    borderWidth: borders.thin,
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  tabInactive: { 
    flex: 1, 
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  tabPanel: {
    flexDirection: 'column',
  },
  authError: { 
    fontSize: 12, 
    marginBottom: spacing.md, 
    textAlign: 'center' 
  },
  themeToggleContainer: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20,
    right: 20,
    zIndex: 10,
  },
});

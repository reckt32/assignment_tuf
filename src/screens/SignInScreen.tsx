import React, { useState } from 'react';
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, TouchableOpacity } from 'react-native';
import { useThemeStore } from '../store/useThemeStore';
import ThemeToggle from '../components/ThemeToggle';
import { useAuthStore } from '../store/useAuthStore';
import FormInput from '../components/FormInput';
import AnimatedButton from '../components/AnimatedButton';
import { validateEmail, validatePassword } from '../utils/validation';
import { typography, radius, borders, spacing } from '../constants/theme';
import { SignInScreenProps } from '../navigation/types';
import { LinearGradient } from 'expo-linear-gradient';

export default function SignInScreen({ navigation }: SignInScreenProps) {
  const colors = useThemeStore((s) => s.colors);
  const { signIn, error, clearError } = useAuthStore();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string | null; password?: string | null }>({});
  const [loading, setLoading] = useState(false);

  const handleSignIn = async () => {
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    setErrors({ email: emailErr, password: passErr });
    if (emailErr || passErr) return;

    setLoading(true);
    clearError();
    await signIn(email, password);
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
              <Text style={[styles.screenTitle, { color: colors.textSecondary }]}>Sign In</Text>
              
              <View style={styles.headerGroup}>
                <View style={[styles.logoContainer, { backgroundColor: colors.accent }]}>
                  <Text style={[typography.logo, { color: colors.textInverse }]}>P</Text>
                </View>
                <Text style={[typography.h1, { color: colors.textMain, marginTop: 12 }]}>Welcome to PayU</Text>
                <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4, textAlign: 'center' }]}>
                  Send money globally with the real exchange rate
                </Text>
              </View>

              {/* Card container */}
              <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
                <View style={styles.cardHeader}>
                  <Text style={[typography.cardTitle, { color: colors.textMain }]}>Get started</Text>
                  <Text style={[typography.body, { color: colors.textSecondary, marginTop: 4 }]}>
                    Sign in to your account or create a new one
                  </Text>
                </View>

                {/* Tab List */}
                <View style={[styles.tabList, { backgroundColor: colors.tabListBg }]}>
                  <View style={[styles.tabActive, { backgroundColor: colors.tabActiveBg, borderColor: colors.border }]}>
                    <Text style={[typography.buttonText, { color: colors.textInverse }]}>Sign In</Text>
                  </View>
                  <TouchableOpacity 
                    style={styles.tabInactive} 
                    onPress={() => navigation.navigate('SignUp')}
                  >
                    <Text style={[typography.buttonText, { color: colors.textSecondary }]}>Sign Up</Text>
                  </TouchableOpacity>
                </View>

                {/* Auth Screen Panel */}
                <View style={styles.tabPanel}>
                  <FormInput
                    label="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    error={errors.email}
                    keyboardType="email-address"
                  />
                  <FormInput
                    label="Password"
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    error={errors.password}
                    isPassword
                  />

                  {error ? <Text style={[styles.authError, { color: colors.error }]}>{error}</Text> : null}

                  <TouchableOpacity style={styles.forgotBtn}>
                    <Text style={[typography.buttonText, { color: colors.textMain }]}>Forgot password?</Text>
                  </TouchableOpacity>

                  <AnimatedButton title="Sign In" onPress={handleSignIn} disabled={loading} variant="primary" />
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
  forgotBtn: { 
    alignSelf: 'flex-start',
    marginBottom: 24,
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

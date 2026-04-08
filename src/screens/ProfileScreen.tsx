import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { useAuthStore } from '../store/useAuthStore';
import { useMonthlyStats } from '../hooks/useMonthlyStats';
import FormInput from '../components/FormInput';
import AnimatedButton from '../components/AnimatedButton';
import ThemeToggle from '../components/ThemeToggle';
import { formatCurrency } from '../utils/formatters';
import { validateFullName, validateEmail, validatePassword, validateConfirmPassword } from '../utils/validation';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { typography, spacing, radius, borders } from '../constants/theme';

export default function ProfileScreen() {
  const { colors, mode } = useThemeStore();
  const { user, updateProfile, signOut } = useAuthStore();
  const stats = useMonthlyStats();
  const [tab, setTab] = useState<'preview' | 'edit'>('preview');
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [saving, setSaving] = useState(false);

  const handleUpdate = async () => {
    const fieldErrors: Record<string, string | null> = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
    };
    if (password) {
      fieldErrors.password = validatePassword(password);
      fieldErrors.confirmPassword = validateConfirmPassword(password, confirmPassword);
    }
    setErrors(fieldErrors);
    if (Object.values(fieldErrors).some(Boolean)) return;

    setSaving(true);
    const updates: any = { fullName: fullName.trim(), email: email.trim() };
    if (password) updates.password = password;
    await updateProfile(updates);
    setSaving(false);
    setTab('preview');
  };

  const initial = user?.fullName?.charAt(0)?.toUpperCase() || 'U';

  return (
    <KeyboardAvoidingView
      style={[styles.flex, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      {mode === 'dark' && (
        <LinearGradient
          colors={[colors.appBgGradientStart, colors.appBgGradientEnd]}
          style={StyleSheet.absoluteFillObject}
        />
      )}
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Top Bar identical to Home and Balances */}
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

        <View style={styles.profileContainer}>
          <View style={styles.avatarSection}>
            <View style={[styles.avatarBox, { backgroundColor: colors.textMain }]}>
              <Text style={[typography.body, { color: colors.background, fontWeight: '700', fontSize: 16 }]}>
                {initial}
              </Text>
            </View>
            <Text style={[typography.body, { color: colors.textMain, fontWeight: '600', fontSize: 16, letterSpacing: -0.31 }]}>
              {user?.fullName || 'User'}
            </Text>
          </View>

          <View style={[styles.tabList, { backgroundColor: mode === 'dark' ? '#2A2A2A' : '#EAEAEA' }]}>
            {(['preview', 'edit'] as const).map((t) => (
              <TouchableOpacity
                key={t}
                onPress={() => setTab(t)}
                style={[styles.tabBtn, tab === t && { backgroundColor: colors.textMain }]}
              >
                <Text style={[typography.body, { fontSize: 14, fontWeight: '500', color: tab === t ? colors.background : colors.textSecondary }]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {tab === 'preview' ? (
            <View style={styles.previewPanel}>
              <View style={styles.infoRow}>
                <Text style={[typography.body, { fontWeight: '500', color: colors.textSecondary }]}>
                  Total spendings: <Text style={{ color: colors.textMain, fontWeight: '700' }}>{formatCurrency(stats.totalExpenses)}</Text>
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={[typography.body, { fontWeight: '500', color: colors.textSecondary }]}>
                  Email : <Text style={{ color: colors.textMain, fontWeight: '700' }}>{user?.email || 'N/A'}</Text>
                </Text>
              </View>
              <View style={styles.infoRow}>
                <Text style={[typography.body, { fontWeight: '500', color: colors.textSecondary }]}>
                  Balance : <Text style={{ color: colors.textMain, fontWeight: '700' }}>{formatCurrency(stats.netBalance)}</Text>
                </Text>
              </View>
            </View>
          ) : (
            <View style={{ marginTop: spacing.md, paddingHorizontal: spacing.sm }}>
              <FormInput label="Full Name" value={fullName} onChangeText={setFullName} error={errors.fullName} placeholder="Enter your full name" />
              <FormInput label="Email" value={email} onChangeText={setEmail} error={errors.email} placeholder="Enter your email" keyboardType="email-address" />
              <FormInput label="Password" value={password} onChangeText={setPassword} error={errors.password} placeholder="Create a password" isPassword />
              <FormInput label="Confirm Password" value={confirmPassword} onChangeText={setConfirmPassword} error={errors.confirmPassword} placeholder="Confirm your password" isPassword />
              <AnimatedButton variant="solid" title="Update Details" onPress={handleUpdate} disabled={saving} />
              
              <TouchableOpacity
                onPress={signOut}
                style={[styles.signOutBtn, { backgroundColor: colors.cardAlt }]}
              >
                <Text style={[typography.body, { color: colors.error, fontWeight: '600' }]}>Sign Out</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  profileContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
  },
  avatarSection: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: spacing.sm, 
    marginBottom: spacing.xl 
  },
  avatarBox: { 
    width: 32, 
    height: 32, 
    borderRadius: 10, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  tabList: { 
    flexDirection: 'row', 
    width: '100%', 
    height: 36, 
    borderRadius: 14, 
    padding: 2, 
    marginBottom: spacing.xl 
  },
  tabBtn: { 
    flex: 1, 
    height: 32, 
    borderRadius: 14, 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  previewPanel: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  infoRow: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  signOutBtn: { 
    marginTop: spacing.xxl, 
    paddingVertical: spacing.md, 
    borderRadius: radius.md, 
    alignItems: 'center',
    marginHorizontal: spacing.sm,
  },
});

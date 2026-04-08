import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { useThemeStore } from './src/store/useThemeStore';
import { useAuthStore } from './src/store/useAuthStore';
import { useTransactionStore } from './src/store/useTransactionStore';
import { useCategoryStore } from './src/store/useCategoryStore';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Medium': Inter_500Medium,
    'Inter-SemiBold': Inter_600SemiBold,
    'Inter-Bold': Inter_700Bold,
  });

  const themeLoaded = useThemeStore((s) => s.isLoaded);
  const authLoaded = useAuthStore((s) => s.isLoaded);
  const user = useAuthStore((s) => s.user);
  const transLoaded = useTransactionStore((s) => s.isLoaded);
  const catLoaded = useCategoryStore((s) => s.isLoaded);
  const loadTheme = useThemeStore((s) => s.loadTheme);
  const loadUser = useAuthStore((s) => s.loadUser);
  const loadTransactions = useTransactionStore((s) => s.loadTransactions);
  const loadCategories = useCategoryStore((s) => s.loadCategories);
  const colors = useThemeStore((s) => s.colors);
  const mode = useThemeStore((s) => s.mode);

  useEffect(() => {
    loadTheme();
    loadUser();
    loadCategories();
  }, []);

  useEffect(() => {
    if (!authLoaded) return;
    loadTransactions(user?.id ?? null);
  }, [authLoaded, user?.id, loadTransactions]);

  const allLoaded = themeLoaded && authLoaded && transLoaded && catLoaded && fontsLoaded;

  if (!allLoaded) {
    return (
      <View style={[styles.loading, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.accent || '#fafafa'} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={styles.flex}>
      <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
      <RootNavigator />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

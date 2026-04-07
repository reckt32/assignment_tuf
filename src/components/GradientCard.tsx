import React from 'react';
import { StyleSheet, ViewStyle, ColorValue, View } from 'react-native';
import { LinearGradient, LinearGradientProps } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { radius, spacing } from '../constants/theme';

interface GradientCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  gradientColors?: string[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
}

export default function GradientCard({ children, style, gradientColors, start, end }: GradientCardProps) {
  const colors = useThemeStore((s) => s.colors);

  return (
    <LinearGradient
      colors={(gradientColors || [colors.gradientStart, colors.gradientEnd]) as [string, string, ...string[]]}
      start={start || { x: 0, y: 0 }}
      end={end || { x: 1, y: 1 }}
      style={[styles.card, style]}
    >
      {children}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.logo, // Figma says 16 for Pastel Card. `radius.logo` is 16. We'll use 16 explicitly or radius.logo
    padding: spacing.xl,
    overflow: 'hidden',
  },
});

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
  const { colors, mode } = useThemeStore();

  return (
    <View style={[{ backgroundColor: colors.cardAlt }, styles.card, style]}>
      <LinearGradient
        colors={(gradientColors || [colors.gradientCardStart, colors.gradientCardEnd]) as [string, string, ...string[]]}
        start={start || { x: 0, y: 0 }}
        end={end || { x: 1, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />
      {/* Simulate Inner Shadow using Border properties on a pseudo-element overlay */}
      <View 
        style={[
          styles.innerShadowOverlay, 
          {
            borderTopColor: mode === 'dark' ? 'rgba(250, 250, 250, 0.15)' : 'rgba(0, 0, 0, 0.05)',
            borderLeftColor: mode === 'dark' ? 'rgba(250, 250, 250, 0.15)' : 'rgba(0, 0, 0, 0.05)',
            borderBottomColor: mode === 'dark' ? 'rgba(0, 0, 0, 0.25)' : 'rgba(255, 255, 255, 0.5)',
            borderRightColor: mode === 'dark' ? 'rgba(0, 0, 0, 0.25)' : 'rgba(255, 255, 255, 0.5)',
          }
        ]} 
        pointerEvents="none" 
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 14, // Exact rounded corners from Figma
    padding: spacing.xl,
    overflow: 'hidden',
    position: 'relative',
  },
  innerShadowOverlay: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 14,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },
});

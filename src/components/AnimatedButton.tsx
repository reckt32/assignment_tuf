import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { typography, radius, borders, spacing } from '../constants/theme';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface AnimatedButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'gradient' | 'outline' | 'primary' | 'solid';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export default function AnimatedButton({
  title,
  onPress,
  variant = 'gradient',
  style,
  textStyle,
  disabled,
}: AnimatedButtonProps) {
  const colors = useThemeStore((s) => s.colors);
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, { damping: 15, stiffness: 300 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 300 });
  };

  if (variant === 'gradient') {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[animatedStyle, { opacity: disabled ? 0.5 : 1 }, style]}
      >
        <LinearGradient
          colors={[colors.gradientStart, colors.gradientEnd]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        >
          <Text style={[typography.buttonText, { color: '#ffffff' }, textStyle]}>{title}</Text>
        </LinearGradient>
      </AnimatedPressable>
    );
  }

  if (variant === 'solid') {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[animatedStyle, styles.primary, { backgroundColor: colors.textMain, opacity: disabled ? 0.5 : 1 }, style]}
      >
        <Text style={[typography.buttonText, { color: colors.background }, textStyle]}>{title}</Text>
      </AnimatedPressable>
    );
  }

  if (variant === 'primary') {
    return (
      <AnimatedPressable
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled}
        style={[
          animatedStyle,
          styles.primary,
          { backgroundColor: colors.accent, opacity: disabled ? 0.5 : 1 },
          style,
        ]}
      >
        <Text style={[typography.buttonText, { color: colors.textInverse }, textStyle]}>{title}</Text>
      </AnimatedPressable>
    );
  }

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        animatedStyle,
        styles.outline,
        { borderColor: colors.accent, opacity: disabled ? 0.5 : 1 },
        style,
      ]}
    >
      <Text style={[typography.buttonText, { color: colors.accent }, textStyle]}>{title}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  gradient: {
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outline: {
    height: 36,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
});

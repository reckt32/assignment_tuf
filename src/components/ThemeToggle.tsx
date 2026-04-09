import React from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useThemeStore } from '../store/useThemeStore';

export default function ThemeToggle() {
  const { mode, toggleTheme, colors } = useThemeStore();

  return (
    <TouchableOpacity onPress={toggleTheme} style={styles.button}>
      <MaterialCommunityIcons
        name={mode === 'dark' ? 'weather-sunny' : 'weather-night'}
        size={22}
        color={colors.textMain}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { padding: 8 },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { typography, spacing, radius, borders } from '../constants/theme';
import { useThemeStore } from '../store/useThemeStore';

export default function DebitCard() {
  const { colors, mode } = useThemeStore();

  return (
    <View style={[styles.container, { borderColor: colors.border, borderWidth: borders.thin }]}>
      <LinearGradient
        colors={['#fed4b4', '#3bb9a1']}
        start={{ x: 0.71, y: 0.28 }}
        end={{ x: -0.28, y: 0.28 }}
        style={styles.gradient}
      />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={[typography.body, styles.bankName]}>ADRBank</Text>
        </View>
        <Text style={styles.cardNumber}>8763 1111 2222 0329</Text>
        <View style={styles.bottomRow}>
          <View>
            <Text style={styles.label}>Card Holder Name</Text>
            <Text style={styles.value}>ALEX</Text>
          </View>
          <View>
            <Text style={styles.label}>Expired Date</Text>
            <Text style={styles.value}>10/28</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 218,
    borderRadius: radius.card,
    overflow: 'hidden',
    position: 'relative',
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 24,
  },
  bankName: {
    color: '#000',
    fontWeight: '700',
  },
  cardNumber: {
    fontFamily: 'Inter',
    fontSize: 22,
    fontWeight: '600',
    letterSpacing: 2,
    color: '#000',
    marginVertical: spacing.md,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 38,
  },
  label: {
    fontFamily: 'Inter',
    fontSize: 12,
    color: 'rgba(0,0,0,0.6)',
    marginBottom: 4,
  },
  value: {
    fontFamily: 'Inter',
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
});

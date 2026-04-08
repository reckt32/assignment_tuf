import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { typography, spacing, radius, borders } from '../constants/theme';
import { useThemeStore } from '../store/useThemeStore';

export default function DebitCard() {
  const { colors } = useThemeStore();

  return (
    <View style={[styles.container, { borderColor: colors.border, borderWidth: borders.thin }]}>
      <LinearGradient
        colors={['#fed4b4', '#3bb9a1']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={[typography.body, styles.bankName]}>ADRBank</Text>
          <View style={styles.actionBadge}>
            <MaterialCommunityIcons name="cached" size={16} color="#3bb9a1" />
          </View>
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
    height: 154,
    borderRadius: radius.card,
    overflow: 'hidden',
    position: 'relative',
    marginHorizontal: 32, // Increased margin to reduce width
    marginBottom: spacing.xl,
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 20,
  },
  actionBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bankName: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 14,
  },
  cardNumber: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 2.5,
    color: '#FFF',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 4,
  },
  value: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    fontWeight: '600',
    color: '#FFF',
  },
});

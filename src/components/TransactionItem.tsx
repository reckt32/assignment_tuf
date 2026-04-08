import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown, SlideOutLeft, useSharedValue, useAnimatedStyle, withTiming, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useThemeStore } from '../store/useThemeStore';
import { useCategoryStore } from '../store/useCategoryStore';
import { Transaction } from '../types';
import { formatCurrency, formatDate } from '../utils/formatters';
import { typography, spacing, borders } from '../constants/theme';

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

interface TransactionItemProps {
  transaction: Transaction;
  index: number;
  onDelete: (id: string) => void;
}

export default function TransactionItem({ transaction, index, onDelete }: TransactionItemProps) {
  const { colors, mode } = useThemeStore();
  const getCategoryById = useCategoryStore((s) => s.getCategoryById);
  const category = getCategoryById(transaction.categoryId);
  const translateX = useSharedValue(0);

  const deleteThreshold = -80;

  const panGesture = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .onUpdate((event) => {
      if (event.translationX < 0) {
        translateX.value = Math.max(event.translationX, -120);
      }
    })
    .onEnd(() => {
      if (translateX.value < deleteThreshold) {
        translateX.value = withTiming(-400, { duration: 200 });
        runOnJS(onDelete)(transaction.id);
      } else {
        translateX.value = withTiming(0, { duration: 200 });
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  let gradientStops = [colors.card, colors.card, colors.card];
  if (mode === 'dark') {
    if (category?.name?.toLowerCase() === 'travel') {
      gradientStops = ['#192d29', '#262626', '#0a0a0a'];
    } else {
      gradientStops = ['#262626', '#0a0a0a', '#0a0a0a'];
    }
  }

  return (
    <Animated.View entering={FadeInDown.delay(index * 50).duration(300)} exiting={SlideOutLeft.duration(200)}>
      <View style={[styles.deleteOverlay, { backgroundColor: colors.error }]}>
        <MaterialCommunityIcons name="trash-can" size={24} color="#FFF" />
      </View>
      <GestureDetector gesture={panGesture}>
        <AnimatedGradient 
          colors={gradientStops as [string, string, ...string[]]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={[styles.container, { borderColor: colors.border, borderWidth: borders.thin }, animatedStyle]}
        >
          <View style={[styles.iconWrapper, { backgroundColor: category?.color + '20' }]}>
            <MaterialCommunityIcons
              name={(category?.icon as any) || 'help-circle'}
              size={24}
              color={category?.color || colors.textSecondary}
            />
          </View>
          <View style={styles.info}>
            <Text numberOfLines={1} style={[typography.body, { color: colors.textMain, fontWeight: '600' }]}>
              {category?.name || 'Unknown'}
            </Text>
            <Text numberOfLines={1} style={[typography.label, { color: colors.textSecondary, marginTop: 4 }]}>
              {transaction.note || formatDate(transaction.date)}
            </Text>
          </View>
          <MaterialCommunityIcons
            name="star-outline"
            size={18}
            color={colors.textSecondary}
            style={styles.starIcon}
          />
          <View style={[styles.amountPill, { backgroundColor: colors.cardAlt }]}>
            <Text numberOfLines={1} style={[typography.body, { color: colors.textMain, fontWeight: '700', fontSize: 14 }]}>
              {formatCurrency(transaction.amount)}
            </Text>
          </View>
        </AnimatedGradient>
      </GestureDetector>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.lg,
    borderRadius: 14, // Figma requirement
    marginBottom: spacing.sm,
    height: 85, // Figma requirement
  },
  deleteOverlay: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: spacing.sm,
    width: 80,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
  },
  starIcon: {
    marginHorizontal: spacing.md,
  },
  amountPill: {
    minWidth: 78,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

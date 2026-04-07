import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Text as SvgText } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { useTransactionStore } from '../store/useTransactionStore';
import { typography, spacing } from '../constants/theme';

const AnimatedRect = Animated.createAnimatedComponent(Rect);

interface DayData {
  label: string;
  amount: number;
}

function getWeeklySpendingData(transactions: any[]): DayData[] {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const now = new Date();
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - now.getDay());
  startOfWeek.setHours(0, 0, 0, 0);

  const dayTotals = days.map((label) => ({ label, amount: 0 }));

  transactions.forEach((t: any) => {
    if (t.type !== 'expense') return;
    const d = new Date(t.date);
    if (d >= startOfWeek && d <= now) {
      dayTotals[d.getDay()].amount += t.amount;
    }
  });

  return dayTotals;
}

function BarItem({ x, width, maxHeight, amount, maxAmount, color, delay }: {
  x: number; width: number; maxHeight: number; amount: number; maxAmount: number; color: string; delay: number;
}) {
  const heightValue = useSharedValue(0);
  const barHeight = maxAmount > 0 ? (amount / maxAmount) * maxHeight : 0;

  useEffect(() => {
    heightValue.value = withTiming(barHeight, {
      duration: 800,
      easing: Easing.out(Easing.cubic),
    });
  }, [barHeight]);

  const animatedProps = useAnimatedProps(() => ({
    height: heightValue.value,
    y: maxHeight - heightValue.value,
  }));

  return (
    <AnimatedRect
      animatedProps={animatedProps}
      x={x}
      width={width}
      rx={4}
      fill={color}
    />
  );
}

export default function SpendingChart() {
  const colors = useThemeStore((s) => s.colors);
  const transactions = useTransactionStore((s) => s.transactions);
  const data = getWeeklySpendingData(transactions);

  const chartWidth = 300;
  const chartHeight = 150;
  const barWidth = 28;
  const gap = (chartWidth - barWidth * 7) / 8;
  const maxAmount = Math.max(...data.map((d) => d.amount), 1);

  return (
    <View style={styles.container}>
      <Text style={[typography.body, { color: colors.textSecondary, fontWeight: '600', marginBottom: spacing.md }]}>
        Current margin: April Spendings
      </Text>
      <Svg width={chartWidth} height={chartHeight + 30} viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`}>
        {data.map((d, i) => {
          const x = gap + i * (barWidth + gap);
          const barColor = i === new Date().getDay() ? colors.accent : colors.border;
          return (
            <React.Fragment key={d.label}>
              <BarItem
                x={x}
                width={barWidth}
                maxHeight={chartHeight}
                amount={d.amount}
                maxAmount={maxAmount}
                color={barColor}
                delay={i * 100}
              />
              <SvgText
                x={x + barWidth / 2}
                y={chartHeight + 20}
                fontSize={12}
                fontFamily="Inter"
                fontWeight="500"
                fill={colors.textSecondary}
                textAnchor="middle"
              >
                {d.label}
              </SvgText>
            </React.Fragment>
          );
        })}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
});

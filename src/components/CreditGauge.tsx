import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { typography, spacing } from '../constants/theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);

interface CreditGaugeProps {
  score: number;
  maxScore?: number;
}

export default function CreditGauge({ score, maxScore = 900 }: CreditGaugeProps) {
  const colors = useThemeStore((s) => s.colors);
  const progress = useSharedValue(0);

  const size = 200;
  const strokeWidth = 16;
  const center = size / 2;
  const radius = center - strokeWidth;
  const startAngle = Math.PI;
  const endAngle = Math.PI * 2;
  const totalAngle = endAngle - startAngle;

  useEffect(() => {
    progress.value = withTiming(score / maxScore, {
      duration: 1500,
      easing: Easing.out(Easing.cubic),
    });
  }, [score]);

  const describeArc = (startA: number, endA: number) => {
    const x1 = center + radius * Math.cos(startA);
    const y1 = center + radius * Math.sin(startA);
    const x2 = center + radius * Math.cos(endA);
    const y2 = center + radius * Math.sin(endA);
    const largeArc = endA - startA > Math.PI ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  const bgPath = describeArc(startAngle, endAngle);

  const getColor = (val: number): string => {
    if (val < 300) return '#FF5A5A';
    if (val < 500) return '#FFB800';
    if (val < 700) return '#00D9A6';
    return '#00D9A6';
  };

  const animatedProps = useAnimatedProps(() => {
    const currentAngle = startAngle + totalAngle * progress.value;
    const x1 = center + radius * Math.cos(startAngle);
    const y1 = center + radius * Math.sin(startAngle);
    const x2 = center + radius * Math.cos(currentAngle);
    const y2 = center + radius * Math.sin(currentAngle);
    const largeArc = (currentAngle - startAngle) > Math.PI ? 1 : 0;
    return {
      d: `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`,
    };
  });

  return (
    <View style={styles.container}>
      <Svg width={size} height={size * 0.55} viewBox={`0 0 ${size} ${size * 0.55}`}>
        <Path
          d={bgPath}
          stroke={colors.border}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
        <AnimatedPath
          animatedProps={animatedProps}
          stroke={getColor(score)}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
        />
      </Svg>
      <View style={styles.scoreContainer}>
        <Text style={[typography.h1, { color: colors.textMain, fontSize: 48, fontWeight: '700' }]}>{score}</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xs }]}>
          Your Credit Score is {score >= 700 ? 'good' : score >= 500 ? 'average' : 'low'}
        </Text>
        <Text style={[typography.label, { color: colors.textSecondary, marginTop: 4, fontSize: 12 }]}>
          Last Check on 21 Apr
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginTop: -30,
  },
});

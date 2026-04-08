import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Rect, Defs, LinearGradient, Stop, Text as SvgText, Line } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { typography, spacing } from '../constants/theme';

const AnimatedRect = Animated.createAnimatedComponent(Rect);

function BarItem({ x, width, maxHeight, amount, maxAmount, delay, gradientId, trackColor }: {
  x: number; width: number; maxHeight: number; amount: number; maxAmount: number; delay: number; gradientId: string; trackColor: string;
}) {
  const heightValue = useSharedValue(0);
  const barHeight = maxAmount > 0 ? Math.max((amount / maxAmount) * maxHeight, 4) : 0;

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
    <>
      <Rect x={x} y={0} width={width} height={maxHeight} rx={width / 2} fill={trackColor} />
      <AnimatedRect
        animatedProps={animatedProps}
        x={x}
        width={width}
        rx={width / 2}
        fill={`url(#${gradientId})`}
      />
    </>
  );
}

export default function SpendingChart() {
  const colors = useThemeStore((s) => s.colors);
  const mode = useThemeStore((s) => s.mode);
  
  // Dummy 6-month or 6-category data matching Figma layout lengths
  const data = [
    { label: 'Nov', amount: 80 },
    { label: 'Dec', amount: 150 },
    { label: 'Jan', amount: 60 },
    { label: 'Feb', amount: 120 },
    { label: 'Mar', amount: 200 },
    { label: 'Apr', amount: 140 },
  ];

  // Adjust dimensions to fit nicely within screen padding
  const chartWidth = 320;
  const chartHeight = 150;
  const barWidth = 20;
  const gap = (chartWidth - barWidth * data.length) / (data.length - 1);
  const maxAmount = Math.max(...data.map((d) => d.amount), 1);

  return (
    <View style={styles.container}>
      <Svg width={chartWidth} height={chartHeight + 30} viewBox={`0 0 ${chartWidth} ${chartHeight + 30}`}>
        <Defs>
          <LinearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={colors.accent} stopOpacity="1" />
            <Stop offset="1" stopColor={colors.teal} stopOpacity="1" />
          </LinearGradient>
        </Defs>

        {/* Optional grid lines */}
        {[0, 1, 2, 3].map((i) => {
          const y = (chartHeight / 3) * i;
          return (
            <Line key={i} x1={0} y1={y} x2={chartWidth} y2={y} stroke={mode === 'dark' ? '#333' : '#B0B0C0'} strokeWidth={1} strokeDasharray="4 4" />
          );
        })}

        {data.map((d, i) => {
          const x = i * (barWidth + gap);
          return (
            <React.Fragment key={d.label}>
              <BarItem
                x={x}
                width={barWidth}
                maxHeight={chartHeight}
                amount={d.amount}
                maxAmount={maxAmount}
                delay={i * 100}
                gradientId="barGradient"
                trackColor={colors.cardAlt === colors.border ? colors.border : mode === 'dark' ? '#262626' : colors.cardAlt}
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
    paddingVertical: spacing.md,
    marginTop: spacing.md,
  },
});

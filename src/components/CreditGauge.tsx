import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import Animated, { useSharedValue, useAnimatedProps, withTiming, Easing, useDerivedValue } from 'react-native-reanimated';
import { useThemeStore } from '../store/useThemeStore';
import { typography, spacing } from '../constants/theme';

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface Segment {
  color: string;
  percent: number;
}

export default function CreditGauge({ score = 660 }: { score?: number }) {
  const { colors, mode } = useThemeStore();
  const progress = useSharedValue(0);
  const scoreProgress = useSharedValue(0);

  const size = 260;
  const strokeWidth = 12; // Slimmer segments
  const sliderWidth = 20; // Thicker pill slider
  const center = size / 2;
  const radius = center - sliderWidth; // Give room for slider

  const capAngle = (strokeWidth / 2) / radius;
  const visualGapAngle = 0.05;

  const segments: Segment[] = [
    { color: '#3BB9A1', percent: 0.40 },
    { color: '#EE89DF', percent: 0.20 },
    { color: '#74B8EF', percent: 0.25 },
    { color: '#FBDE9D', percent: 0.15 },
  ];

  const minScore = 300;
  const maxScore = 850;
  const clampedScore = Math.max(minScore, Math.min(score, maxScore));
  const scorePercent = (clampedScore - minScore) / (maxScore - minScore);

  let knobColor = segments[0].color;
  let acc = 0;
  for (let s of segments) {
    acc += s.percent;
    if (scorePercent <= acc) {
      knobColor = s.color;
      break;
    }
  }

  const getScoreLabel = () => {
    if (score < 580) return 'Your Credit Score is poor';
    if (score < 670) return 'Your Credit Score is average';
    if (score < 740) return 'Your Credit Score is good';
    if (score < 800) return 'Your Credit Score is very good';
    return 'Your Credit Score is excellent';
  };

  const totalVisibleSegmentAngle = Math.PI - (segments.length - 1) * visualGapAngle;

  const segmentPaths = segments.map((seg, i) => {
    const previousVisiblePercent = segments.slice(0, i).reduce((acc, s) => acc + s.percent, 0);
    const visibleStart = Math.PI + previousVisiblePercent * totalVisibleSegmentAngle + i * visualGapAngle;
    const pathStart = visibleStart + capAngle;
    const maxPathAngle = Math.max(0.001, seg.percent * totalVisibleSegmentAngle - 2 * capAngle);
    return { pathStart, maxPathAngle, percent: seg.percent, previousVisiblePercent };
  });

  useEffect(() => {
    progress.value = withTiming(1, { duration: 1200, easing: Easing.out(Easing.cubic) });
    scoreProgress.value = withTiming(scorePercent, { duration: 1500, easing: Easing.out(Easing.cubic) });
  }, [scorePercent]);

  const describeArc = (startA: number, endA: number, customRadius = radius) => {
    'worklet';
    const x1 = center + customRadius * Math.cos(startA);
    const y1 = center + customRadius * Math.sin(startA);
    const x2 = center + customRadius * Math.cos(endA);
    const y2 = center + customRadius * Math.sin(endA);
    const largeArc = endA - startA > Math.PI ? 1 : 0;
    return `M ${x1} ${y1} A ${customRadius} ${customRadius} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  const sliderAnimatedProps = useAnimatedProps(() => {
    const currentPercent = scoreProgress.value;
    const angle = Math.PI + currentPercent * Math.PI;
    const halfWidth = 0.03; // ~2-3 degrees either side for the pill
    return {
      d: describeArc(angle - halfWidth, angle + halfWidth),
    };
  });

  const sliderDotProps = useAnimatedProps(() => {
    const currentPercent = scoreProgress.value;
    const angle = Math.PI + currentPercent * Math.PI;
    return {
      cx: center + radius * Math.cos(angle),
      cy: center + radius * Math.sin(angle),
    };
  });

  const innerTrackRadius = radius - 18;

  return (
    <View style={styles.container}>
      <Svg width={size} height={size / 2 + 10} viewBox={`0 0 ${size} ${size / 2 + 10}`}>
        
        {/* Inner Dashed Line */}
        <Path 
          d={describeArc(Math.PI, 2 * Math.PI, innerTrackRadius)}
          stroke={mode === 'dark' ? '#3A3A3A' : '#CACACA'}
          strokeWidth={1.5}
          strokeDasharray="4 6"
          fill="none"
        />

        {/* Colored Segments */}
        {segments.map((seg, i) => {
          const pathInfo = segmentPaths[i];
          const animatedProps = useAnimatedProps(() => {
            const segPercentProgress = Math.max(0, Math.min(seg.percent, progress.value - pathInfo.previousVisiblePercent));
            const progressRatio = segPercentProgress / seg.percent; 
            if (progressRatio <= 0) return { d: 'M -1000 -1000' };
            const currentPathAngle = progressRatio * pathInfo.maxPathAngle;
            const arcEnd = pathInfo.pathStart + Math.max(currentPathAngle, 0.001); 
            return { d: describeArc(pathInfo.pathStart, arcEnd) };
          });

          return (
            <AnimatedPath
              key={i}
              animatedProps={animatedProps}
              stroke={seg.color}
              strokeWidth={strokeWidth}
              fill="none"
              strokeLinecap="round"
            />
          );
        })}

        {/* Moving Slider Pill & Dot */}
        <AnimatedPath
          animatedProps={sliderAnimatedProps}
          stroke={knobColor}
          strokeWidth={sliderWidth}
          fill="none"
          strokeLinecap="round"
        />
        <AnimatedCircle
          animatedProps={sliderDotProps}
          r={4}
          fill="#FFFFFF"
        />

      </Svg>
      
      {/* Inner Content Simulating Credit Score */}
      <View style={[styles.innerContent]}>
        <Text style={[typography.h1, { color: colors.textMain, fontSize: 44, letterSpacing: -1 }]}>
          {clampedScore}
        </Text>
        <Text style={[typography.body, { color: colors.textMain, fontWeight: '600', marginTop: 4 }]}>
          {getScoreLabel()}
        </Text>
        <Text style={[typography.label, { color: colors.textSecondary }]}>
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
    marginVertical: spacing.lg,
  },
  innerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -40, // Pull up to sit inside the semi-circle
  },
});

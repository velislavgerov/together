import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors, Typography } from '@/constants/theme';

interface HealthScoreProps {
  score: number; // 0-100
  size?: number;
  label?: string;
}

export function HealthScore({ score, size = 100, label = 'Health Score' }: HealthScoreProps) {
  const strokeWidth = size * 0.08;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedScore = Math.min(100, Math.max(0, score));
  const progress = (clampedScore / 100) * circumference;
  const center = size / 2;

  const getColor = () => {
    if (clampedScore >= 75) return Colors.secondary;
    if (clampedScore >= 50) return Colors.accent;
    if (clampedScore >= 25) return Colors.primary;
    return Colors.error;
  };

  const getEmoji = () => {
    if (clampedScore >= 80) return '🌸';
    if (clampedScore >= 60) return '💛';
    if (clampedScore >= 40) return '🌱';
    if (clampedScore > 0) return '🌧️';
    return '—';
  };

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={Colors.border}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <Circle
          cx={center}
          cy={center}
          r={radius}
          stroke={getColor()}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={`${progress} ${circumference}`}
          strokeLinecap="round"
          rotation="-90"
          origin={`${center}, ${center}`}
        />
      </Svg>
      <View style={[styles.center, { width: size, height: size }]}>
        {clampedScore > 0 ? (
          <>
            <Text style={[styles.emoji]}>{getEmoji()}</Text>
            <Text style={[styles.score, { fontSize: size * 0.22 }]}>{clampedScore}</Text>
          </>
        ) : (
          <Text style={styles.empty}>—</Text>
        )}
      </View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  center: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 16,
    lineHeight: 20,
  },
  score: {
    fontWeight: '700',
    color: Colors.text,
    lineHeight: undefined,
  },
  empty: {
    ...Typography.h2,
    color: Colors.textMuted,
  },
  label: {
    ...Typography.caption,
    color: Colors.textSecondary,
    marginTop: 6,
    textAlign: 'center',
  },
});

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';

interface StepIndicatorProps {
  total: number;
  current: number; // 0-indexed
  labels?: string[];
  style?: object;
}

export function StepIndicator({ total, current, labels, style }: StepIndicatorProps) {
  return (
    <View style={[styles.container, style]}>
      {/* Progress bar */}
      <View style={styles.barTrack}>
        <View
          style={[
            styles.barFill,
            { width: `${((current + 1) / total) * 100}%` },
          ]}
        />
      </View>

      {/* Dots */}
      <View style={styles.dots}>
        {Array.from({ length: total }).map((_, i) => (
          <View key={i} style={styles.dotWrapper}>
            <View
              style={[
                styles.dot,
                i < current && styles.dotCompleted,
                i === current && styles.dotActive,
              ]}
            >
              {i < current && <Text style={styles.checkmark}>✓</Text>}
              {i === current && <Text style={styles.dotNumber}>{i + 1}</Text>}
            </View>
            {labels?.[i] && (
              <Text style={[styles.dotLabel, i === current && styles.dotLabelActive]}>
                {labels[i]}
              </Text>
            )}
          </View>
        ))}
      </View>

      <Text style={styles.stepText}>
        Step {current + 1} of {total}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.sm,
  },
  barTrack: {
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: Radii.full,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: Radii.full,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  dotWrapper: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
  },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotCompleted: {
    backgroundColor: Colors.secondary,
  },
  dotActive: {
    backgroundColor: Colors.primary,
  },
  checkmark: {
    fontSize: 12,
    color: Colors.white,
    fontWeight: '700',
  },
  dotNumber: {
    fontSize: 11,
    color: Colors.white,
    fontWeight: '700',
  },
  dotLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    maxWidth: 64,
  },
  dotLabelActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  stepText: {
    ...Typography.small,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});

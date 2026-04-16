import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withRepeat,
  withSequence,
} from 'react-native-reanimated';
import { Colors, Spacing, Typography } from '@/constants/theme';

interface StreakDisplayProps {
  count: number;
  label?: string;
  size?: 'small' | 'large';
  celebrate?: boolean;
}

export function StreakDisplay({ count, label = 'day streak', size = 'large', celebrate = false }: StreakDisplayProps) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (celebrate) {
      scale.value = withRepeat(
        withSequence(withSpring(1.2), withSpring(1)),
        3,
        false
      );
    }
  }, [celebrate]);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const isSmall = size === 'small';

  return (
    <Animated.View style={[styles.container, isSmall && styles.containerSmall, animStyle]}>
      <Text style={[styles.flame, isSmall && styles.flameSmall]}>
        {count > 0 ? '🔥' : '💤'}
      </Text>
      <View>
        <Text style={[styles.count, isSmall && styles.countSmall]}>
          {count}
        </Text>
        <Text style={[styles.label, isSmall && styles.labelSmall]}>{label}</Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  containerSmall: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  flame: {
    fontSize: 28,
  },
  flameSmall: {
    fontSize: 18,
  },
  count: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.accent,
    lineHeight: 32,
  },
  countSmall: {
    fontSize: 18,
    lineHeight: 22,
  },
  label: {
    ...Typography.small,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  labelSmall: {
    fontSize: 11,
  },
});

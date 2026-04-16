import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
} from 'react-native-reanimated';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';
import { Habit } from '@/constants/habits';

interface HabitCardProps {
  habit: Habit;
  onDone?: () => void;
  done?: boolean;
}

export function HabitCard({ habit, onDone, done = false }: HabitCardProps) {
  const [isDone, setIsDone] = useState(done);
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handleDone = () => {
    scale.value = withSequence(withSpring(0.95), withSpring(1));
    setIsDone(true);
    onDone?.();
  };

  return (
    <Animated.View style={[styles.card, animStyle]}>
      <View style={styles.header}>
        <View style={styles.pillarBadge}>
          <Text style={styles.pillarText}>{habit.pillar}</Text>
        </View>
        <Text style={styles.duration}>{habit.durationMinutes} min</Text>
      </View>
      <View style={styles.body}>
        <Text style={styles.icon}>{habit.icon}</Text>
        <View style={styles.textBlock}>
          <Text style={styles.title}>{habit.title}</Text>
          <Text style={styles.description}>{habit.description}</Text>
        </View>
      </View>
      <Pressable
        style={[styles.doneButton, isDone && styles.doneButtonDone]}
        onPress={handleDone}
        disabled={isDone}
      >
        <Text style={[styles.doneButtonText, isDone && styles.doneButtonTextDone]}>
          {isDone ? '✓ Done!' : 'Mark as done'}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    ...Shadows.md,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  pillarBadge: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
  },
  pillarText: {
    ...Typography.caption,
    color: Colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  duration: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  body: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  icon: {
    fontSize: 32,
    lineHeight: 40,
  },
  textBlock: {
    flex: 1,
  },
  title: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: 4,
  },
  description: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  doneButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
  },
  doneButtonDone: {
    backgroundColor: Colors.secondary,
  },
  doneButtonText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '600',
  },
  doneButtonTextDone: {
    color: Colors.white,
  },
});

import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

interface CoolOffTimerProps {
  durationMinutes?: number;
  onComplete?: () => void;
}

const BREATHE_MESSAGES = [
  "Breathe in... breathe out.",
  "You are safe. This will pass.",
  "Your body is calming down.",
  "You can handle this.",
  "Slow your breath. Slow your heart.",
];

export function CoolOffTimer({ durationMinutes = 20, onComplete }: CoolOffTimerProps) {
  const totalSeconds = durationMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const opacity = useSharedValue(1);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSecondsLeft((s) => {
          if (s <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);
            onComplete?.();
            return 0;
          }
          return s - 1;
        });
        setMessageIndex((i) => (i + 1) % BREATHE_MESSAGES.length);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  useEffect(() => {
    if (isRunning) {
      opacity.value = withRepeat(
        withSequence(
          withTiming(0.4, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        true
      );
    } else {
      opacity.value = withTiming(1);
    }
  }, [isRunning]);

  const breatheStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const progressPercent = ((totalSeconds - secondsLeft) / totalSeconds) * 100;

  const handleStart = () => {
    setSecondsLeft(totalSeconds);
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    setSecondsLeft(totalSeconds);
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  return (
    <View style={styles.container}>
      <View style={styles.timerCircle}>
        <View
          style={[
            styles.progressRing,
            { borderColor: progressPercent > 50 ? Colors.secondary : Colors.primary },
          ]}
        />
        <Text style={styles.time}>
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </Text>
        <Text style={styles.timerLabel}>{isRunning ? 'cooling off' : `${durationMinutes} min`}</Text>
      </View>

      {isRunning && (
        <Animated.Text style={[styles.breatheMessage, breatheStyle]}>
          {BREATHE_MESSAGES[messageIndex]}
        </Animated.Text>
      )}

      <View style={styles.buttons}>
        {!isRunning ? (
          <Pressable style={styles.startButton} onPress={handleStart}>
            <Text style={styles.startButtonText}>Start Cool-Off</Text>
          </Pressable>
        ) : (
          <Pressable style={styles.stopButton} onPress={handleStop}>
            <Text style={styles.stopButtonText}>End Early</Text>
          </Pressable>
        )}
      </View>

      {secondsLeft === 0 && (
        <View style={styles.completedBanner}>
          <Text style={styles.completedText}>
            ✓ Ready to reconnect. Take a breath, then come back together.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: Spacing.lg,
  },
  timerCircle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.md,
  },
  progressRing: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    borderWidth: 6,
  },
  time: {
    fontSize: 36,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: 2,
  },
  timerLabel: {
    ...Typography.small,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  breatheMessage: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
    paddingHorizontal: Spacing.xl,
  },
  buttons: {
    width: '100%',
  },
  startButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  startButtonText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '700',
  },
  stopButton: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stopButtonText: {
    ...Typography.bodyMedium,
    color: Colors.textSecondary,
  },
  completedBanner: {
    backgroundColor: Colors.secondary + '20',
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  completedText: {
    ...Typography.body,
    color: Colors.secondary,
    textAlign: 'center',
  },
});

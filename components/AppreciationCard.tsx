import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

const PROMPTS = [
  "I appreciate that you...",
  "One thing I love about you is...",
  "You made me smile today when...",
  "I'm grateful for the way you...",
  "Something I notice about you that I admire...",
];

interface AppreciationCardProps {
  onSubmit?: (text: string) => void;
  submitted?: boolean;
  submittedText?: string;
}

export function AppreciationCard({ onSubmit, submitted, submittedText }: AppreciationCardProps) {
  const promptIndex = Math.floor(Date.now() / 86400000) % PROMPTS.length;
  const [text, setText] = useState('');

  if (submitted && submittedText) {
    return (
      <View style={[styles.card, styles.submittedCard]}>
        <Text style={styles.submittedLabel}>Today's appreciation ✓</Text>
        <Text style={styles.submittedText}>"{submittedText}"</Text>
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.heartIcon}>💛</Text>
        <Text style={styles.label}>Daily Appreciation</Text>
      </View>
      <Text style={styles.prompt}>{PROMPTS[promptIndex]}</Text>
      <TextInput
        style={styles.input}
        value={text}
        onChangeText={setText}
        placeholder="Write something..."
        placeholderTextColor={Colors.textMuted}
        multiline
        maxLength={200}
      />
      <Pressable
        style={[styles.button, !text.trim() && styles.buttonDisabled]}
        onPress={() => text.trim() && onSubmit?.(text.trim())}
        disabled={!text.trim()}
      >
        <Text style={styles.buttonText}>Send appreciation</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    ...Shadows.md,
  },
  submittedCard: {
    backgroundColor: '#FFF8E7',
    borderWidth: 1,
    borderColor: Colors.accentLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  heartIcon: {
    fontSize: 18,
  },
  label: {
    ...Typography.smallMedium,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  prompt: {
    ...Typography.h3,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    padding: Spacing.sm,
    ...Typography.body,
    color: Colors.text,
    minHeight: 72,
    textAlignVertical: 'top',
    marginBottom: Spacing.sm,
  },
  button: {
    backgroundColor: Colors.accent,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  buttonText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '600',
  },
  submittedLabel: {
    ...Typography.smallMedium,
    color: Colors.secondary,
    marginBottom: Spacing.xs,
  },
  submittedText: {
    ...Typography.body,
    color: Colors.text,
    fontStyle: 'italic',
  },
});

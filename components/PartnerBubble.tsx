import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

interface PartnerBubbleProps {
  partnerName: string;
  text: string;
  label?: string;
  emoji?: string;
}

export function PartnerBubble({ partnerName, text, label, emoji = '💬' }: PartnerBubbleProps) {
  const initial = partnerName.charAt(0).toUpperCase();

  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initial}</Text>
      </View>
      <View style={styles.bubbleWrapper}>
        <Text style={styles.name}>{partnerName}</Text>
        {label && <Text style={styles.label}>{label}</Text>}
        <View style={styles.bubble}>
          <Text style={styles.text}>{emoji} {text}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  avatarText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '700',
  },
  bubbleWrapper: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...Typography.smallMedium,
    color: Colors.textSecondary,
  },
  label: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  bubble: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.lg,
    borderTopLeftRadius: 4,
    padding: Spacing.sm + 2,
    ...Shadows.sm,
  },
  text: {
    ...Typography.body,
    color: Colors.text,
  },
});

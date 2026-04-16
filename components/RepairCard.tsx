import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  ScrollView,
} from 'react-native';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';
import { REPAIR_PHRASES, REPAIR_CATEGORIES, RepairCategory, getPhrasesByCategory } from '@/constants/repair-phrases';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface RepairCardProps {
  onCopy?: (phrase: string) => void;
}

export function RepairCard({ onCopy }: RepairCardProps) {
  const [selectedCategory, setSelectedCategory] = useState<RepairCategory>('De-escalation');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const phrases = getPhrasesByCategory(selectedCategory);

  const handleCopy = (id: string, phrase: string) => {
    setCopiedId(id);
    onCopy?.(phrase);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryScroll}
      >
        {REPAIR_CATEGORIES.map((cat) => (
          <Pressable
            key={cat}
            style={[styles.categoryPill, selectedCategory === cat && styles.categoryPillActive]}
            onPress={() => setSelectedCategory(cat)}
          >
            <Text style={[styles.categoryText, selectedCategory === cat && styles.categoryTextActive]}>
              {cat}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.phrases}>
        {phrases.map((item) => (
          <View key={item.id} style={styles.phraseCard}>
            <Text style={styles.phraseText}>"{item.phrase}"</Text>
            {item.note && <Text style={styles.phraseNote}>{item.note}</Text>}
            <Pressable
              style={[styles.useButton, copiedId === item.id && styles.useButtonCopied]}
              onPress={() => handleCopy(item.id, item.phrase)}
            >
              <Text style={styles.useButtonText}>
                {copiedId === item.id ? '✓ Copied' : 'Use this'}
              </Text>
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.md,
  },
  categoryScroll: {
    paddingHorizontal: 2,
    gap: Spacing.xs,
    flexDirection: 'row',
  },
  categoryPill: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radii.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.card,
  },
  categoryPillActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    ...Typography.smallMedium,
    color: Colors.textSecondary,
  },
  categoryTextActive: {
    color: Colors.white,
    fontWeight: '600',
  },
  phrases: {
    gap: Spacing.sm,
  },
  phraseCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    ...Shadows.sm,
  },
  phraseText: {
    ...Typography.body,
    color: Colors.text,
    fontStyle: 'italic',
    lineHeight: 24,
    marginBottom: Spacing.xs,
  },
  phraseNote: {
    ...Typography.small,
    color: Colors.textMuted,
    marginBottom: Spacing.sm,
  },
  useButton: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.sm,
    paddingVertical: Spacing.xs,
    paddingHorizontal: Spacing.sm,
    alignSelf: 'flex-start',
  },
  useButtonCopied: {
    backgroundColor: Colors.secondary + '30',
  },
  useButtonText: {
    ...Typography.smallMedium,
    color: Colors.textSecondary,
  },
});

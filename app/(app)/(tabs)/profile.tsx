import React from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { useStore } from '@/lib/store';
import { HealthScore } from '@/components/HealthScore';
import { StreakDisplay } from '@/components/StreakDisplay';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

export default function ProfileScreen() {
  const { profile, partner, couple, streakCount, healthScore, signOut } = useStore();

  const handleSignOut = () => {
    Alert.alert('Sign out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: signOut },
    ]);
  };

  const relationshipStageLabel = () => {
    const stage = couple?.relationship_stage;
    if (!stage) return null;
    const labels: Record<string, string> = {
      less_than_1_year: 'Less than a year together',
      '1_2_years': '1–2 years together',
      '3_5_years': '3–5 years together',
      '6_10_years': '6–10 years together',
      '10_plus_years': '10+ years together',
    };
    return labels[stage] ?? stage;
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      {/* Profile header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {profile?.display_name.charAt(0).toUpperCase() ?? '?'}
          </Text>
        </View>
        <Text style={styles.name}>{profile?.display_name}</Text>
        {couple?.relationship_stage && (
          <Text style={styles.relationshipLength}>
            {relationshipStageLabel()} 💛
          </Text>
        )}
      </View>

      {/* Health & Streak */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <HealthScore score={healthScore} size={90} label="Relationship Health" />
        </View>
        <View style={styles.statCard}>
          <StreakDisplay count={streakCount} size="large" />
          {streakCount > 0 && (
            <Text style={styles.streakSub}>consecutive days</Text>
          )}
        </View>
      </View>

      {/* Partner */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Partner</Text>
        {partner ? (
          <View style={styles.partnerCard}>
            <View style={styles.partnerAvatar}>
              <Text style={styles.partnerAvatarText}>
                {partner.display_name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.partnerInfo}>
              <Text style={styles.partnerName}>{partner.display_name}</Text>
              <Text style={styles.partnerStatus}>Connected ✓</Text>
            </View>
          </View>
        ) : (
          <Pressable
            style={styles.inviteCard}
            onPress={() => router.push('/(app)/invite-partner')}
          >
            <Text style={styles.inviteIcon}>💌</Text>
            <View>
              <Text style={styles.inviteTitle}>Invite your partner</Text>
              <Text style={styles.inviteSub}>They haven't joined yet</Text>
            </View>
            <Text style={styles.inviteArrow}>→</Text>
          </Pressable>
        )}
      </View>

      {/* Goals */}
      {couple?.goals && couple.goals.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Working on</Text>
          <View style={styles.goalsCard}>
            {couple.goals.map((goal, i) => (
              <View key={i} style={styles.goalChip}>
                <Text style={styles.goalText}>{goal}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Quick Actions</Text>
        <View style={styles.actionsCard}>
          <Pressable
            style={styles.action}
            onPress={() => router.push('/(app)/weekly-checkin')}
          >
            <Text style={styles.actionIcon}>📋</Text>
            <Text style={styles.actionText}>Weekly Check-In</Text>
            <Text style={styles.actionArrow}>→</Text>
          </Pressable>
          <View style={styles.actionDivider} />
          <Pressable
            style={styles.action}
            onPress={() => router.push('/(app)/ai-coach')}
          >
            <Text style={styles.actionIcon}>🤖</Text>
            <Text style={styles.actionText}>AI Relationship Coach</Text>
            <Text style={styles.actionArrow}>→</Text>
          </Pressable>
          <View style={styles.actionDivider} />
          <Pressable
            style={styles.action}
            onPress={() => router.push('/(app)/invite-partner')}
          >
            <Text style={styles.actionIcon}>💌</Text>
            <Text style={styles.actionText}>Invite / Manage Partner</Text>
            <Text style={styles.actionArrow}>→</Text>
          </Pressable>
        </View>
      </View>

      {/* Account */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Account</Text>
        <View style={styles.actionsCard}>
          <Pressable style={styles.action} onPress={handleSignOut}>
            <Text style={styles.actionIcon}>👋</Text>
            <Text style={[styles.actionText, { color: Colors.error }]}>Sign Out</Text>
          </Pressable>
        </View>
      </View>

      <Text style={styles.version}>together · built with love on Gottman principles</Text>
      <View style={{ height: Spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  container: { padding: Spacing.lg, gap: Spacing.md },
  header: { paddingTop: Spacing.xl, alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.md,
  },
  avatarText: { fontSize: 36, color: Colors.white, fontWeight: '700' },
  name: { ...Typography.h1, color: Colors.text },
  relationshipLength: { ...Typography.body, color: Colors.textSecondary, fontStyle: 'italic' },
  statsRow: { flexDirection: 'row', gap: Spacing.sm },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: 'center',
    gap: Spacing.xs,
    ...Shadows.sm,
  },
  streakSub: { ...Typography.caption, color: Colors.textMuted },
  section: { gap: Spacing.xs },
  sectionLabel: {
    ...Typography.smallMedium,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  partnerCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  partnerAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  partnerAvatarText: { ...Typography.h3, color: Colors.white, fontWeight: '700' },
  partnerInfo: { gap: 2 },
  partnerName: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '600' },
  partnerStatus: { ...Typography.small, color: Colors.secondary },
  inviteCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    ...Shadows.sm,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: Colors.border,
  },
  inviteIcon: { fontSize: 24 },
  inviteTitle: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '600' },
  inviteSub: { ...Typography.small, color: Colors.textMuted },
  inviteArrow: { marginLeft: 'auto', ...Typography.body, color: Colors.primary },
  goalsCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
    ...Shadows.sm,
  },
  goalChip: {
    backgroundColor: Colors.primary + '20',
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  goalText: { ...Typography.smallMedium, color: Colors.primary },
  actionsCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    ...Shadows.sm,
    overflow: 'hidden',
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    padding: Spacing.md,
  },
  actionDivider: { height: 1, backgroundColor: Colors.border, marginHorizontal: Spacing.md },
  actionIcon: { fontSize: 20 },
  actionText: { ...Typography.bodyMedium, color: Colors.text, flex: 1 },
  actionArrow: { ...Typography.body, color: Colors.textMuted },
  version: { ...Typography.caption, color: Colors.textMuted, textAlign: 'center', paddingTop: Spacing.sm },
});

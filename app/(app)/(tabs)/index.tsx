import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { useStore } from '@/lib/store';
import { HabitCard } from '@/components/HabitCard';
import { AppreciationCard } from '@/components/AppreciationCard';
import { StreakDisplay } from '@/components/StreakDisplay';
import { HealthScore } from '@/components/HealthScore';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';
import { format, isMonday } from 'date-fns';

export default function HomeScreen() {
  const {
    profile,
    partner,
    couple,
    todayHabit,
    checkInDone,
    streakCount,
    healthScore,
    todayCheckin,
    fetchDailyContent,
    submitCheckIn,
  } = useStore();

  const [refreshing, setRefreshing] = React.useState(false);
  const isWeeklyCheckInDue = isMonday(new Date());

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchDailyContent();
    setRefreshing(false);
  };

  const handleAppreciationSubmit = async (text: string) => {
    if (!checkInDone) {
      await submitCheckIn({
        connection_score: todayCheckin?.connection_score ?? 3,
        stress_level: todayCheckin?.stress_level ?? 2,
        share_text: todayCheckin?.share_text ?? '',
        appreciation_text: text,
      });
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
      }
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greeting()},</Text>
          <Text style={styles.name}>{profile?.display_name ?? 'friend'} 👋</Text>
          <Text style={styles.date}>{format(new Date(), 'EEEE, MMMM d')}</Text>
        </View>
        <StreakDisplay count={streakCount} size="small" />
      </View>

      {/* Weekly check-in banner */}
      {isWeeklyCheckInDue && (
        <Pressable
          style={styles.weeklyBanner}
          onPress={() => router.push('/(app)/weekly-checkin')}
        >
          <Text style={styles.weeklyBannerIcon}>📋</Text>
          <View style={styles.weeklyBannerText}>
            <Text style={styles.weeklyBannerTitle}>Weekly Check-In</Text>
            <Text style={styles.weeklyBannerSub}>Today's a great day to connect deeply</Text>
          </View>
          <Text style={styles.weeklyBannerArrow}>→</Text>
        </Pressable>
      )}

      {/* Partner status */}
      {couple && !couple.partner_b && (
        <Pressable
          style={styles.inviteBanner}
          onPress={() => router.push('/(app)/invite-partner')}
        >
          <Text style={styles.inviteIcon}>💌</Text>
          <View style={styles.inviteText}>
            <Text style={styles.inviteTitle}>Invite your partner</Text>
            <Text style={styles.inviteSub}>Your partner hasn't joined yet — send them the link</Text>
          </View>
          <Text style={styles.inviteArrow}>→</Text>
        </Pressable>
      )}

      {/* Daily Habit */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Today's Habit</Text>
        <HabitCard habit={todayHabit} />
      </View>

      {/* Check-In CTA */}
      {!checkInDone && (
        <Pressable
          style={styles.checkinCTA}
          onPress={() => router.push('/(app)/(tabs)/checkin')}
        >
          <Text style={styles.checkinCTAIcon}>💬</Text>
          <View>
            <Text style={styles.checkinCTATitle}>Daily check-in waiting</Text>
            <Text style={styles.checkinCTASub}>How are you both feeling today?</Text>
          </View>
          <Text style={styles.checkinCTAArrow}>→</Text>
        </Pressable>
      )}

      {checkInDone && (
        <View style={styles.checkinDone}>
          <Text style={styles.checkinDoneIcon}>✓</Text>
          <Text style={styles.checkinDoneText}>Check-in complete for today</Text>
        </View>
      )}

      {/* Appreciation */}
      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Send an Appreciation</Text>
        <AppreciationCard
          submitted={!!todayCheckin?.appreciation_text}
          submittedText={todayCheckin?.appreciation_text ?? undefined}
          onSubmit={handleAppreciationSubmit}
        />
      </View>

      {/* Health & Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <HealthScore score={healthScore} size={80} label="Relationship" />
        </View>
        <View style={styles.statCard}>
          <StreakDisplay count={streakCount} size="large" />
        </View>
      </View>

      {/* Partner connection */}
      {partner && (
        <View style={styles.partnerCard}>
          <Text style={styles.partnerCardTitle}>Connected with</Text>
          <View style={styles.partnerRow}>
            <View style={styles.partnerAvatar}>
              <Text style={styles.partnerAvatarText}>
                {partner.display_name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text style={styles.partnerName}>{partner.display_name}</Text>
            <Text style={styles.partnerHeart}>💛</Text>
          </View>
        </View>
      )}

      {/* AI Coach teaser */}
      <Pressable
        style={styles.coachCard}
        onPress={() => router.push('/(app)/ai-coach')}
      >
        <Text style={styles.coachIcon}>🤖</Text>
        <View>
          <Text style={styles.coachTitle}>AI Relationship Coach</Text>
          <Text style={styles.coachSub}>Get guidance from Gottman principles</Text>
        </View>
        <Text style={styles.coachArrow}>→</Text>
      </Pressable>

      <View style={styles.bottomPad} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  container: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingTop: Spacing.xl,
    marginBottom: Spacing.xs,
  },
  greeting: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  name: {
    ...Typography.h1,
    color: Colors.text,
  },
  date: {
    ...Typography.small,
    color: Colors.textMuted,
    marginTop: 2,
  },
  weeklyBanner: {
    backgroundColor: Colors.secondary + '20',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  weeklyBannerIcon: { fontSize: 22 },
  weeklyBannerText: { flex: 1 },
  weeklyBannerTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    fontWeight: '600',
  },
  weeklyBannerSub: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  weeklyBannerArrow: {
    ...Typography.body,
    color: Colors.secondary,
    fontWeight: '700',
  },
  inviteBanner: {
    backgroundColor: Colors.primary + '18',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
  },
  inviteIcon: { fontSize: 22 },
  inviteText: { flex: 1 },
  inviteTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    fontWeight: '600',
  },
  inviteSub: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  inviteArrow: {
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '700',
  },
  section: { gap: Spacing.xs },
  sectionLabel: {
    ...Typography.smallMedium,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  checkinCTA: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    ...Shadows.sm,
    borderWidth: 1.5,
    borderColor: Colors.primary + '40',
  },
  checkinCTAIcon: { fontSize: 24 },
  checkinCTATitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    fontWeight: '600',
  },
  checkinCTASub: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  checkinCTAArrow: {
    marginLeft: 'auto',
    ...Typography.body,
    color: Colors.primary,
    fontWeight: '700',
  },
  checkinDone: {
    backgroundColor: Colors.secondary + '20',
    borderRadius: Radii.md,
    padding: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  checkinDoneIcon: { fontSize: 16, color: Colors.secondary },
  checkinDoneText: {
    ...Typography.smallMedium,
    color: Colors.secondary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  partnerCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    ...Shadows.sm,
    gap: Spacing.xs,
  },
  partnerCardTitle: {
    ...Typography.small,
    color: Colors.textMuted,
  },
  partnerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  partnerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  partnerAvatarText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '700',
  },
  partnerName: {
    ...Typography.h3,
    color: Colors.text,
  },
  partnerHeart: { fontSize: 18, marginLeft: 'auto' },
  coachCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  coachIcon: { fontSize: 24 },
  coachTitle: {
    ...Typography.bodyMedium,
    color: Colors.text,
    fontWeight: '600',
  },
  coachSub: {
    ...Typography.small,
    color: Colors.textSecondary,
  },
  coachArrow: {
    marginLeft: 'auto',
    ...Typography.body,
    color: Colors.textMuted,
  },
  bottomPad: { height: Spacing.xl },
});

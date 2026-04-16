import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  Share,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import * as Linking from 'expo-linking';
import { router } from 'expo-router';
import { useStore } from '@/lib/store';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

export default function InvitePartnerScreen() {
  const { couple, partner, invite, createInvite, acceptInvite } = useStore();
  const [joinCode, setJoinCode] = useState('');
  const [mode, setMode] = useState<'invite' | 'join'>(!couple ? 'join' : 'invite');
  const [generatingCode, setGeneratingCode] = useState(false);
  const [joiningCouple, setJoiningCouple] = useState(false);

  const inviteCode = invite?.invite_code ?? '';
  const deepLink = Linking.createURL(`/(app)/invite-partner?code=${inviteCode}`);

  // Auto-generate invite when landing on the invite tab with a couple but no pending invite
  useEffect(() => {
    if (mode === 'invite' && couple && !invite && !generatingCode) {
      handleGenerateCode();
    }
  }, [mode, couple]);

  const handleGenerateCode = async () => {
    setGeneratingCode(true);
    const { error } = await createInvite();
    setGeneratingCode(false);
    if (error) Alert.alert('Error generating code', error);
  };

  const handleShare = async () => {
    if (!inviteCode) return;
    try {
      await Share.share({
        message: `Join me on together — a daily relationship practice app 💑\n\nUse invite code: ${inviteCode}\n\nOr tap: ${deepLink}`,
        title: 'Join me on together',
      });
    } catch {
      Alert.alert('Could not share', 'Please copy the code manually.');
    }
  };

  const handleJoin = async () => {
    const code = joinCode.trim().toUpperCase();
    if (!code) {
      Alert.alert('Enter code', "Please enter your partner's invite code.");
      return;
    }
    setJoiningCouple(true);
    const { error } = await acceptInvite(code);
    setJoiningCouple(false);
    if (error) {
      Alert.alert('Could not join', error);
    } else {
      Alert.alert('Connected! 💛', 'You and your partner are now linked.', [
        { text: "Let's go", onPress: () => router.replace('/(app)/(tabs)') },
      ]);
    }
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>

      <View style={styles.header}>
        <Text style={styles.headerEmoji}>💌</Text>
        <Text style={styles.title}>Connect with Your Partner</Text>
        <Text style={styles.subtitle}>
          One of you creates the couple, the other joins using an invite code.
        </Text>
      </View>

      {/* Mode tabs */}
      <View style={styles.modeTabs}>
        <Pressable
          style={[styles.modeTab, mode === 'invite' && styles.modeTabActive]}
          onPress={() => setMode('invite')}
        >
          <Text style={[styles.modeTabText, mode === 'invite' && styles.modeTabTextActive]}>
            Share My Code
          </Text>
        </Pressable>
        <Pressable
          style={[styles.modeTab, mode === 'join' && styles.modeTabActive]}
          onPress={() => setMode('join')}
        >
          <Text style={[styles.modeTabText, mode === 'join' && styles.modeTabTextActive]}>
            Enter Partner's Code
          </Text>
        </Pressable>
      </View>

      {/* ── Share tab ─────────────────────────── */}
      {mode === 'invite' && (
        <View style={styles.inviteSection}>
          {partner ? (
            <View style={styles.connectedCard}>
              <Text style={styles.connectedEmoji}>💛</Text>
              <Text style={styles.connectedTitle}>You're connected!</Text>
              <Text style={styles.connectedSub}>
                You and {partner.display_name} are linked and sharing a journey.
              </Text>
            </View>
          ) : !couple ? (
            <View style={styles.noCouple}>
              <Text style={styles.noCoupleText}>
                Complete onboarding first to get your invite code.
              </Text>
              <Pressable
                style={styles.onboardButton}
                onPress={() => router.push('/(app)/onboarding')}
              >
                <Text style={styles.onboardButtonText}>Go to Onboarding</Text>
              </Pressable>
            </View>
          ) : generatingCode ? (
            <View style={styles.loadingCard}>
              <ActivityIndicator color={Colors.primary} />
              <Text style={styles.loadingText}>Generating your invite code…</Text>
            </View>
          ) : (
            <>
              <View style={styles.codeCard}>
                <Text style={styles.codeLabel}>Your Invite Code</Text>
                <Text style={styles.codeText}>{inviteCode || '········'}</Text>
                <Text style={styles.codeNote}>Valid for 7 days · share with your partner</Text>
              </View>

              <Pressable style={styles.shareButton} onPress={handleShare}>
                <Text style={styles.shareButtonText}>Share via Message / Link</Text>
              </Pressable>

              <Pressable style={styles.refreshButton} onPress={handleGenerateCode}>
                <Text style={styles.refreshButtonText}>Generate New Code</Text>
              </Pressable>

              <View style={styles.pendingCard}>
                <Text style={styles.pendingIcon}>⏳</Text>
                <Text style={styles.pendingText}>
                  Waiting for your partner to join with this code
                </Text>
              </View>
            </>
          )}
        </View>
      )}

      {/* ── Join tab ──────────────────────────── */}
      {mode === 'join' && (
        <View style={styles.joinSection}>
          <View style={styles.joinCard}>
            <Text style={styles.joinTitle}>Enter your partner's code</Text>
            <Text style={styles.joinSub}>
              Ask your partner to share their 8-character invite code from the app.
            </Text>
            <TextInput
              style={styles.codeInput}
              value={joinCode}
              onChangeText={(t) => setJoinCode(t.toUpperCase())}
              placeholder="ABC1 2XYZ"
              placeholderTextColor={Colors.textMuted}
              autoCapitalize="characters"
              autoCorrect={false}
              maxLength={8}
            />
            <Pressable
              style={[styles.joinButton, joiningCouple && styles.joinButtonDisabled]}
              onPress={handleJoin}
              disabled={joiningCouple}
            >
              {joiningCouple ? (
                <ActivityIndicator color={Colors.white} />
              ) : (
                <Text style={styles.joinButtonText}>Connect with Partner 💛</Text>
              )}
            </Pressable>
          </View>
        </View>
      )}

      <View style={styles.helpCard}>
        <Text style={styles.helpTitle}>How it works</Text>
        <Text style={styles.helpItem}>1. One partner signs up and completes onboarding</Text>
        <Text style={styles.helpItem}>2. They share their invite code or link</Text>
        <Text style={styles.helpItem}>3. The other partner signs up and enters the code</Text>
        <Text style={styles.helpItem}>4. You're connected — start your daily practice!</Text>
      </View>

      <View style={{ height: Spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: Colors.background },
  container: { padding: Spacing.lg, gap: Spacing.md },
  backButton: { paddingTop: Spacing.xl, marginBottom: Spacing.xs },
  backText: { ...Typography.bodyMedium, color: Colors.primary },
  header: { alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.sm },
  headerEmoji: { fontSize: 48 },
  title: { ...Typography.h1, color: Colors.text, textAlign: 'center' },
  subtitle: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  modeTabs: {
    flexDirection: 'row',
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    padding: 4,
  },
  modeTab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: Radii.sm,
    alignItems: 'center',
  },
  modeTabActive: { backgroundColor: Colors.card, ...Shadows.sm },
  modeTabText: { ...Typography.smallMedium, color: Colors.textSecondary },
  modeTabTextActive: { color: Colors.text, fontWeight: '700' },
  inviteSection: { gap: Spacing.md },
  loadingCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.md,
    ...Shadows.sm,
  },
  loadingText: { ...Typography.body, color: Colors.textSecondary },
  codeCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.xs,
    ...Shadows.md,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: Colors.primaryLight,
  },
  codeLabel: {
    ...Typography.smallMedium,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  codeText: { fontSize: 36, fontWeight: '800', color: Colors.primary, letterSpacing: 8 },
  codeNote: { ...Typography.small, color: Colors.textMuted },
  shareButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  shareButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
  refreshButton: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  refreshButtonText: { ...Typography.smallMedium, color: Colors.textSecondary },
  pendingCard: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  pendingIcon: { fontSize: 20 },
  pendingText: { ...Typography.body, color: Colors.textSecondary, flex: 1 },
  connectedCard: {
    backgroundColor: Colors.secondary + '18',
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  connectedEmoji: { fontSize: 48 },
  connectedTitle: { ...Typography.h2, color: Colors.text },
  connectedSub: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  noCouple: { alignItems: 'center', gap: Spacing.md, padding: Spacing.xl },
  noCoupleText: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  onboardButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  onboardButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
  joinSection: { gap: Spacing.md },
  joinCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    gap: Spacing.md,
    ...Shadows.md,
  },
  joinTitle: { ...Typography.h2, color: Colors.text },
  joinSub: { ...Typography.body, color: Colors.textSecondary },
  codeInput: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
    letterSpacing: 6,
  },
  joinButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  joinButtonDisabled: { opacity: 0.6 },
  joinButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
  helpCard: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
  },
  helpTitle: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '600', marginBottom: 4 },
  helpItem: { ...Typography.small, color: Colors.textSecondary },
});

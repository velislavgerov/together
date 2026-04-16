import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { useStore } from '@/lib/store';
import { PartnerBubble } from '@/components/PartnerBubble';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

const SCALE_LABELS = ['😔', '😕', '😐', '🙂', '😊'];
const STRESS_LABELS = ['😌', '🙂', '😐', '😟', '😫'];

function ScalePicker({
  value,
  onChange,
  labels,
}: {
  value: number;
  onChange: (v: number) => void;
  labels: string[];
}) {
  return (
    <View style={scalePicker.row}>
      {[1, 2, 3, 4, 5].map((v) => (
        <Pressable
          key={v}
          style={[scalePicker.button, value === v && scalePicker.buttonActive]}
          onPress={() => onChange(v)}
        >
          <Text style={scalePicker.emoji}>{labels[v - 1]}</Text>
          <Text style={[scalePicker.number, value === v && scalePicker.numberActive]}>
            {v}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const scalePicker = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: Spacing.xs,
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderRadius: Radii.md,
    backgroundColor: Colors.backgroundSecondary,
    borderWidth: 2,
    borderColor: 'transparent',
    gap: 2,
  },
  buttonActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '18',
  },
  emoji: { fontSize: 22 },
  number: {
    ...Typography.smallMedium,
    color: Colors.textMuted,
  },
  numberActive: {
    color: Colors.primary,
    fontWeight: '700',
  },
});

export default function CheckInScreen() {
  const { profile, partner, todayCheckin, partnerCheckin, checkInDone, submitCheckIn, isLoading } =
    useStore();

  const [connection, setConnection] = useState(todayCheckin?.connection_score ?? 3);
  const [stress, setStress] = useState(todayCheckin?.stress_level ?? 2);
  const [shareText, setShareText] = useState(todayCheckin?.share_text ?? '');
  const [appreciation, setAppreciation] = useState(todayCheckin?.appreciation_text ?? '');

  const checkScale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const handleSubmit = async () => {
    checkScale.value = withSequence(withSpring(0.95), withSpring(1.05), withSpring(1));
    const { error } = await submitCheckIn({
      connection_score: connection,
      stress_level: stress,
      share_text: shareText,
      appreciation_text: appreciation,
    });
    if (error) {
      Alert.alert('Error', error);
    }
  };

  if (checkInDone) {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
        <View style={styles.doneHeader}>
          <Text style={styles.doneEmoji}>✓</Text>
          <Text style={styles.doneTitle}>Today's check-in done</Text>
          <Text style={styles.doneSub}>
            {partnerCheckin
              ? `${partner?.display_name ?? 'Your partner'} also checked in today.`
              : `Waiting for ${partner?.display_name ?? 'your partner'} to check in...`}
          </Text>
        </View>

        {/* My responses */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Your responses</Text>
          <View style={styles.responseRow}>
            <Text style={styles.responseLabel}>Connection</Text>
            <Text style={styles.responseValue}>
              {SCALE_LABELS[(todayCheckin?.connection_score ?? 3) - 1]}{' '}
              {todayCheckin?.connection_score}/5
            </Text>
          </View>
          <View style={styles.responseRow}>
            <Text style={styles.responseLabel}>Stress</Text>
            <Text style={styles.responseValue}>
              {STRESS_LABELS[(todayCheckin?.stress_level ?? 2) - 1]}{' '}
              {todayCheckin?.stress_level}/5
            </Text>
          </View>
          {todayCheckin?.share_text && (
            <View style={styles.shareBlock}>
              <Text style={styles.responseLabel}>You shared:</Text>
              <Text style={styles.shareText}>"{todayCheckin.share_text}"</Text>
            </View>
          )}
          {todayCheckin?.appreciation_text && (
            <View style={styles.shareBlock}>
              <Text style={styles.responseLabel}>Your appreciation:</Text>
              <Text style={styles.shareText}>"{todayCheckin.appreciation_text}"</Text>
            </View>
          )}
        </View>

        {/* Partner responses */}
        {partnerCheckin && partner && (
          <View style={styles.card}>
            <Text style={styles.cardLabel}>{partner.display_name}'s responses</Text>
            <View style={styles.responseRow}>
              <Text style={styles.responseLabel}>Connection</Text>
              <Text style={styles.responseValue}>
                {SCALE_LABELS[(partnerCheckin.connection_score) - 1]}{' '}
                {partnerCheckin.connection_score}/5
              </Text>
            </View>
            <View style={styles.responseRow}>
              <Text style={styles.responseLabel}>Stress</Text>
              <Text style={styles.responseValue}>
                {STRESS_LABELS[(partnerCheckin.stress_level) - 1]}{' '}
                {partnerCheckin.stress_level}/5
              </Text>
            </View>
            {partnerCheckin.share_text && (
              <PartnerBubble
                partnerName={partner.display_name}
                text={partnerCheckin.share_text}
                label="shared"
              />
            )}
            {partnerCheckin.appreciation_text && (
              <PartnerBubble
                partnerName={partner.display_name}
                text={partnerCheckin.appreciation_text}
                label="appreciation for you 💛"
                emoji="💛"
              />
            )}
          </View>
        )}

        {!partnerCheckin && (
          <View style={styles.waitingCard}>
            <Text style={styles.waitingEmoji}>⏳</Text>
            <Text style={styles.waitingText}>
              Partner responses will appear here once {partner?.display_name ?? 'your partner'} checks in
            </Text>
          </View>
        )}
        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.pageHeader}>
          <Text style={styles.pageTitle}>Daily Check-In</Text>
          <Text style={styles.pageSubtitle}>A moment to tune in to each other</Text>
        </View>

        {/* Connection */}
        <View style={styles.card}>
          <Text style={styles.question}>How connected do you feel today?</Text>
          <ScalePicker value={connection} onChange={setConnection} labels={SCALE_LABELS} />
        </View>

        {/* Stress */}
        <View style={styles.card}>
          <Text style={styles.question}>What's your stress level right now?</Text>
          <ScalePicker value={stress} onChange={setStress} labels={STRESS_LABELS} />
        </View>

        {/* Share */}
        <View style={styles.card}>
          <Text style={styles.question}>One thing to share with your partner</Text>
          <Text style={styles.questionSub}>Something on your mind, a win, or just how you're doing</Text>
          <TextInput
            style={styles.textArea}
            value={shareText}
            onChangeText={setShareText}
            placeholder="I've been thinking about..."
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={300}
          />
          <Text style={styles.charCount}>{shareText.length}/300</Text>
        </View>

        {/* Appreciation */}
        <View style={styles.card}>
          <Text style={styles.question}>One appreciation for your partner</Text>
          <Text style={styles.questionSub}>Something you noticed or felt grateful for</Text>
          <TextInput
            style={styles.textArea}
            value={appreciation}
            onChangeText={setAppreciation}
            placeholder="I appreciate that you..."
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={300}
          />
        </View>

        {/* Submit */}
        <Animated.View style={checkStyle}>
          <Pressable
            style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={isLoading}
          >
            <Text style={styles.submitText}>
              {isLoading ? 'Submitting...' : 'Complete Check-In ✓'}
            </Text>
          </Pressable>
        </Animated.View>

        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  container: { padding: Spacing.lg, gap: Spacing.md },
  pageHeader: { paddingTop: Spacing.xl, gap: 4, marginBottom: Spacing.xs },
  pageTitle: { ...Typography.h1, color: Colors.text },
  pageSubtitle: { ...Typography.body, color: Colors.textSecondary },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  question: { ...Typography.h3, color: Colors.text },
  questionSub: { ...Typography.small, color: Colors.textSecondary, marginTop: -Spacing.xs },
  textArea: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    padding: Spacing.sm,
    ...Typography.body,
    color: Colors.text,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  charCount: { ...Typography.caption, color: Colors.textMuted, textAlign: 'right' },
  submitButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.lg,
    paddingVertical: Spacing.md + 2,
    alignItems: 'center',
    ...Shadows.md,
  },
  submitButtonDisabled: { opacity: 0.6 },
  submitText: { ...Typography.h3, color: Colors.white, fontWeight: '700' },
  doneHeader: { paddingTop: Spacing.xl, alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.md },
  doneEmoji: { fontSize: 48 },
  doneTitle: { ...Typography.h2, color: Colors.text },
  doneSub: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  cardLabel: { ...Typography.smallMedium, color: Colors.textMuted, textTransform: 'uppercase', letterSpacing: 0.5 },
  responseRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  responseLabel: { ...Typography.body, color: Colors.textSecondary },
  responseValue: { ...Typography.bodyMedium, color: Colors.text },
  shareBlock: { gap: 4 },
  shareText: { ...Typography.body, color: Colors.text, fontStyle: 'italic' },
  waitingCard: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.lg,
    padding: Spacing.lg,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  waitingEmoji: { fontSize: 32 },
  waitingText: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
});

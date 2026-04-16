import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { CoolOffTimer } from '@/components/CoolOffTimer';
import { RepairCard } from '@/components/RepairCard';
import { StepIndicator } from '@/components/StepIndicator';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';
import { useStore } from '@/lib/store';

type RepairMode = 'home' | 'cooloff' | 'phrases' | 'guided';

const GUIDED_STEPS = [
  { title: 'What happened?', subtitle: 'Describe the situation — just the facts, no blame.' },
  { title: 'How did it make you feel?', subtitle: 'Use feeling words: hurt, scared, disconnected, frustrated...' },
  { title: 'What do you need right now?', subtitle: 'Be specific: reassurance, space, apology, to be heard...' },
  { title: 'Repair statement', subtitle: 'Build a statement that takes responsibility and expresses care.' },
];

export default function RepairScreen() {
  const { profile } = useStore();
  const [mode, setMode] = useState<RepairMode>('home');
  const [guidedStep, setGuidedStep] = useState(0);
  const [guidedAnswers, setGuidedAnswers] = useState(['', '', '', '']);
  const [timerDone, setTimerDone] = useState(false);

  const updateAnswer = (idx: number, text: string) => {
    const next = [...guidedAnswers];
    next[idx] = text;
    setGuidedAnswers(next);
  };

  if (mode === 'cooloff') {
    return (
      <ScrollView style={styles.cooloffScreen} contentContainerStyle={styles.cooloffContainer}>
        <Pressable style={styles.backButton} onPress={() => setMode('home')}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.cooloffTitle}>Cool-Off Time</Text>
        <Text style={styles.cooloffSub}>
          Physiological flooding makes resolution impossible.{'\n'}
          Give yourselves time to calm down.
        </Text>
        <CoolOffTimer durationMinutes={20} onComplete={() => setTimerDone(true)} />
        {timerDone && (
          <Pressable
            style={styles.reconnectButton}
            onPress={() => { setMode('phrases'); setTimerDone(false); }}
          >
            <Text style={styles.reconnectText}>We're ready — try repair phrases →</Text>
          </Pressable>
        )}
        <View style={styles.breathingTips}>
          <Text style={styles.breathingTitle}>While you wait:</Text>
          <Text style={styles.breathingItem}>• Take slow, deep breaths (4 in, hold 4, out 6)</Text>
          <Text style={styles.breathingItem}>• Drink some water</Text>
          <Text style={styles.breathingItem}>• Do something calming alone</Text>
          <Text style={styles.breathingItem}>• Remind yourself: you love each other</Text>
        </View>
      </ScrollView>
    );
  }

  if (mode === 'phrases') {
    return (
      <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
        <Pressable style={styles.backButton} onPress={() => setMode('home')}>
          <Text style={styles.backText}>← Back</Text>
        </Pressable>
        <Text style={styles.sectionTitle}>Repair Phrases</Text>
        <Text style={styles.sectionSub}>
          These are evidence-based phrases from Gottman research. Tap "Use this" to copy one.
        </Text>
        <RepairCard />
        <Pressable
          style={styles.guidedButton}
          onPress={() => setMode('guided')}
        >
          <Text style={styles.guidedButtonText}>Try the guided resolution →</Text>
        </Pressable>
        <View style={{ height: Spacing.xl }} />
      </ScrollView>
    );
  }

  if (mode === 'guided') {
    const step = GUIDED_STEPS[guidedStep];
    const isLast = guidedStep === GUIDED_STEPS.length - 1;

    return (
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.screen} contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
          <Pressable style={styles.backButton} onPress={() => setMode('phrases')}>
            <Text style={styles.backText}>← Phrases</Text>
          </Pressable>

          <StepIndicator
            total={GUIDED_STEPS.length}
            current={guidedStep}
            labels={['Event', 'Feelings', 'Needs', 'Repair']}
          />

          <View style={styles.guidedCard}>
            <Text style={styles.guidedTitle}>{step.title}</Text>
            <Text style={styles.guidedSub}>{step.subtitle}</Text>
            <TextInput
              style={styles.guidedInput}
              value={guidedAnswers[guidedStep]}
              onChangeText={(t) => updateAnswer(guidedStep, t)}
              placeholder="Your response..."
              placeholderTextColor={Colors.textMuted}
              multiline
              autoFocus
            />
          </View>

          {guidedStep === 3 && guidedAnswers[3].trim() && (
            <View style={styles.repairPreview}>
              <Text style={styles.repairPreviewLabel}>Your repair statement:</Text>
              <Text style={styles.repairPreviewText}>"{guidedAnswers[3]}"</Text>
            </View>
          )}

          <View style={styles.guidedNavRow}>
            {guidedStep > 0 && (
              <Pressable
                style={styles.prevButton}
                onPress={() => setGuidedStep((s) => s - 1)}
              >
                <Text style={styles.prevButtonText}>← Previous</Text>
              </Pressable>
            )}
            {!isLast ? (
              <Pressable
                style={[styles.nextButton, !guidedAnswers[guidedStep].trim() && styles.nextButtonDisabled]}
                onPress={() => setGuidedStep((s) => s + 1)}
                disabled={!guidedAnswers[guidedStep].trim()}
              >
                <Text style={styles.nextButtonText}>Next →</Text>
              </Pressable>
            ) : (
              <Pressable
                style={styles.finishButton}
                onPress={() => {
                  Alert.alert(
                    'Nice work 💛',
                    "You've completed the guided resolution. When you're ready, share your repair statement with your partner.",
                    [{ text: 'Done', onPress: () => setMode('home') }]
                  );
                }}
              >
                <Text style={styles.finishButtonText}>Complete Resolution ✓</Text>
              </Pressable>
            )}
          </View>
          <View style={{ height: Spacing.xl }} />
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }

  // Home mode
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.container}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Conflict Repair</Text>
        <Text style={styles.pageSubtitle}>
          Every couple disagrees. What matters is how you repair.
        </Text>
      </View>

      {/* Emergency pause */}
      <View style={styles.emergencyCard}>
        <Text style={styles.emergencyTitle}>🛑 In the middle of it?</Text>
        <Text style={styles.emergencyBody}>
          When things get heated, the most powerful thing you can do is pause. It's not giving up — it's protecting your connection.
        </Text>
        <Pressable
          style={styles.pauseButton}
          onPress={() => setMode('cooloff')}
        >
          <Text style={styles.pauseButtonText}>Pause Conversation (20 min)</Text>
        </Pressable>
      </View>

      {/* Repair phrases */}
      <Pressable style={styles.featureCard} onPress={() => setMode('phrases')}>
        <View style={styles.featureIcon}>
          <Text style={{ fontSize: 28 }}>💬</Text>
        </View>
        <View style={styles.featureText}>
          <Text style={styles.featureTitle}>Repair Phrases</Text>
          <Text style={styles.featureSub}>
            Words that have been shown to de-escalate and rebuild connection
          </Text>
        </View>
        <Text style={styles.featureArrow}>→</Text>
      </Pressable>

      {/* Guided resolution */}
      <Pressable style={styles.featureCard} onPress={() => setMode('guided')}>
        <View style={styles.featureIcon}>
          <Text style={{ fontSize: 28 }}>🗺️</Text>
        </View>
        <View style={styles.featureText}>
          <Text style={styles.featureTitle}>Guided Resolution</Text>
          <Text style={styles.featureSub}>
            A step-by-step flow: what happened, feelings, needs, and repair
          </Text>
        </View>
        <Text style={styles.featureArrow}>→</Text>
      </Pressable>

      {/* Gottman tip */}
      <View style={styles.tipCard}>
        <Text style={styles.tipLabel}>Gottman Insight</Text>
        <Text style={styles.tipText}>
          69% of relationship problems are perpetual — they never fully resolve. The goal isn't to "win" but to understand each other and make it safe to disagree.
        </Text>
      </View>

      <View style={{ height: Spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  cooloffScreen: { flex: 1, backgroundColor: '#EEF4F0' },
  container: { padding: Spacing.lg, gap: Spacing.md },
  cooloffContainer: { padding: Spacing.lg, gap: Spacing.lg },
  backButton: { paddingTop: Spacing.xl, marginBottom: Spacing.xs },
  backText: { ...Typography.bodyMedium, color: Colors.primary },
  pageHeader: { paddingTop: Spacing.xl, gap: 4, marginBottom: Spacing.xs },
  pageTitle: { ...Typography.h1, color: Colors.text },
  pageSubtitle: { ...Typography.body, color: Colors.textSecondary },
  emergencyCard: {
    backgroundColor: '#FFF0ED',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.primaryLight,
    ...Shadows.sm,
  },
  emergencyTitle: { ...Typography.h3, color: Colors.primaryDark },
  emergencyBody: { ...Typography.body, color: Colors.textSecondary },
  pauseButton: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
    ...Shadows.sm,
  },
  pauseButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
  featureCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  featureIcon: {
    width: 52,
    height: 52,
    borderRadius: Radii.md,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureText: { flex: 1 },
  featureTitle: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '600' },
  featureSub: { ...Typography.small, color: Colors.textSecondary, marginTop: 2 },
  featureArrow: { ...Typography.body, color: Colors.textMuted },
  tipCard: {
    backgroundColor: Colors.secondary + '18',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.secondaryLight,
  },
  tipLabel: { ...Typography.smallMedium, color: Colors.secondary, textTransform: 'uppercase', letterSpacing: 0.5 },
  tipText: { ...Typography.body, color: Colors.textSecondary, lineHeight: 22 },
  cooloffTitle: { ...Typography.h1, color: Colors.text, textAlign: 'center' },
  cooloffSub: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  reconnectButton: {
    backgroundColor: Colors.secondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  reconnectText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
  breathingTips: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
    ...Shadows.sm,
  },
  breathingTitle: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '600', marginBottom: 4 },
  breathingItem: { ...Typography.body, color: Colors.textSecondary },
  sectionTitle: { ...Typography.h2, color: Colors.text, paddingTop: Spacing.xs },
  sectionSub: { ...Typography.body, color: Colors.textSecondary },
  guidedButton: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  guidedButtonText: { ...Typography.bodyMedium, color: Colors.primary, fontWeight: '600' },
  guidedCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    ...Shadows.md,
  },
  guidedTitle: { ...Typography.h2, color: Colors.text },
  guidedSub: { ...Typography.body, color: Colors.textSecondary },
  guidedInput: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    padding: Spacing.sm,
    ...Typography.body,
    color: Colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
  },
  repairPreview: {
    backgroundColor: Colors.secondary + '15',
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.secondary,
  },
  repairPreviewLabel: { ...Typography.smallMedium, color: Colors.secondary },
  repairPreviewText: { ...Typography.body, color: Colors.text, fontStyle: 'italic' },
  guidedNavRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.sm },
  prevButton: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
  },
  prevButtonText: { ...Typography.bodyMedium, color: Colors.textSecondary },
  nextButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
  },
  nextButtonDisabled: { opacity: 0.4 },
  nextButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
  finishButton: {
    flex: 2,
    backgroundColor: Colors.secondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
  },
  finishButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
});

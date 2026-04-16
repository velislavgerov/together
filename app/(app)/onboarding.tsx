import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { useStore } from '@/lib/store';
import { StepIndicator } from '@/components/StepIndicator';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';
import { subYears, subMonths } from 'date-fns';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// relationship_stage is stored as a text label in the DB
const DURATION_OPTIONS = [
  { label: 'Less than a year', value: 'less_than_1_year' },
  { label: '1–2 years', value: '1_2_years' },
  { label: '3–5 years', value: '3_5_years' },
  { label: '6–10 years', value: '6_10_years' },
  { label: '10+ years', value: '10_plus_years' },
  { label: 'Prefer not to say', value: null },
];

const GOAL_OPTIONS = [
  { id: 'communication', label: '💬 Communication', desc: 'Express ourselves better' },
  { id: 'appreciation', label: '💛 Appreciation', desc: 'Show gratitude more often' },
  { id: 'conflict', label: '🕊️ Conflict', desc: 'Fight fair, repair faster' },
  { id: 'rituals', label: '✨ Rituals', desc: 'Create meaningful routines' },
  { id: 'reconnection', label: '🤝 Reconnection', desc: 'Feel closer again' },
  { id: 'intimacy', label: '🌸 Intimacy', desc: 'Deepen physical & emotional closeness' },
];

const STEP_LABELS = ['Duration', 'Living', 'Goals', 'Partner'];

export default function OnboardingScreen() {
  const { createCouple } = useStore();
  const [step, setStep] = useState(0);
  const [duration, setDuration] = useState<string | null | undefined>(undefined);
  const [liveTogether, setLiveTogether] = useState<boolean | null>(null);
  const [longDistance, setLongDistance] = useState(false);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const toggleGoal = (id: string) => {
    setSelectedGoals((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const canProceed = () => {
    if (step === 0) return duration !== undefined;
    if (step === 1) return liveTogether !== null;
    if (step === 2) return selectedGoals.length > 0;
    return true;
  };

  const handleFinishOnboarding = async () => {
    setSaving(true);
    const { error } = await createCouple({
      relationshipStage: duration ?? null,
      livingTogether: liveTogether ?? false,
      longDistance,
      goals: selectedGoals,
    });
    setSaving(false);
    if (error) {
      Alert.alert('Error', error);
      return;
    }
    router.replace('/(app)/invite-partner');
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepEmoji}>⏳</Text>
            <Text style={styles.stepTitle}>How long have you been together?</Text>
            <Text style={styles.stepSub}>This helps us tailor your experience</Text>
            <View style={styles.optionList}>
              {DURATION_OPTIONS.map((opt) => (
                <Pressable
                  key={opt.label}
                  style={[styles.option, duration === opt.value && styles.optionSelected]}
                  onPress={() => setDuration(opt.value)}
                >
                  <Text style={[styles.optionText, duration === opt.value && styles.optionTextSelected]}>
                    {opt.label}
                  </Text>
                  {duration === opt.value && <Text style={styles.optionCheck}>✓</Text>}
                </Pressable>
              ))}
            </View>
          </View>
        );

      case 1:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepEmoji}>🏠</Text>
            <Text style={styles.stepTitle}>Do you live together?</Text>
            <Text style={styles.stepSub}>This affects which habits we suggest</Text>
            <View style={styles.yesNoRow}>
              <Pressable
                style={[styles.yesNoButton, liveTogether === true && styles.yesNoSelected]}
                onPress={() => setLiveTogether(true)}
              >
                <Text style={styles.yesNoEmoji}>🏡</Text>
                <Text style={[styles.yesNoText, liveTogether === true && styles.yesNoTextSelected]}>
                  Yes, we do
                </Text>
              </Pressable>
              <Pressable
                style={[styles.yesNoButton, liveTogether === false && styles.yesNoSelected]}
                onPress={() => setLiveTogether(false)}
              >
                <Text style={styles.yesNoEmoji}>🏙️</Text>
                <Text style={[styles.yesNoText, liveTogether === false && styles.yesNoTextSelected]}>
                  Not yet
                </Text>
              </Pressable>
            </View>
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepEmoji}>🎯</Text>
            <Text style={styles.stepTitle}>What would you like to work on?</Text>
            <Text style={styles.stepSub}>Pick as many as feel right — you can always change these</Text>
            <View style={styles.goalGrid}>
              {GOAL_OPTIONS.map((g) => (
                <Pressable
                  key={g.id}
                  style={[styles.goalCard, selectedGoals.includes(g.id) && styles.goalCardSelected]}
                  onPress={() => toggleGoal(g.id)}
                >
                  <Text style={styles.goalLabel}>{g.label}</Text>
                  <Text style={styles.goalDesc}>{g.desc}</Text>
                  {selectedGoals.includes(g.id) && (
                    <View style={styles.goalCheck}>
                      <Text style={styles.goalCheckText}>✓</Text>
                    </View>
                  )}
                </Pressable>
              ))}
            </View>
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepEmoji}>💌</Text>
            <Text style={styles.stepTitle}>Almost there!</Text>
            <Text style={styles.stepSub}>
              Once you tap "Create & Invite", we'll set up your couple and give you an invite code to share with your partner.
            </Text>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>Your setup:</Text>
              <Text style={styles.summaryItem}>
                ⏳ {DURATION_OPTIONS.find((d) => d.value === (duration ?? null))?.label ?? 'Duration not set'}
              </Text>
              <Text style={styles.summaryItem}>
                🏠 {liveTogether ? 'Living together' : 'Living separately'}
              </Text>
              <Text style={styles.summaryItem}>
                🎯 {selectedGoals.length} goal{selectedGoals.length !== 1 ? 's' : ''} selected
              </Text>
            </View>
            <Text style={styles.partnerNote}>
              Your partner will sign up separately and enter your invite code to connect.
            </Text>
          </View>
        );
    }
  };

  return (
    <View style={styles.screen}>
      {/* Gradient header */}
      <LinearGradient
        colors={[Colors.primary + 'AA', Colors.background]}
        style={styles.gradientHeader}
      >
        <Text style={styles.appLogo}>💑 together</Text>
      </LinearGradient>

      <View style={styles.progressContainer}>
        <StepIndicator total={4} current={step} labels={STEP_LABELS} />
      </View>

      <ScrollView style={styles.flex} contentContainerStyle={styles.scrollContent}>
        {renderStep()}
        <View style={{ height: Spacing.xl * 2 }} />
      </ScrollView>

      {/* Bottom nav */}
      <View style={styles.bottomNav}>
        {step > 0 ? (
          <Pressable style={styles.prevButton} onPress={() => setStep((s) => s - 1)}>
            <Text style={styles.prevButtonText}>← Back</Text>
          </Pressable>
        ) : (
          <View style={styles.prevButton} />
        )}
        {step < 3 ? (
          <Pressable
            style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]}
            onPress={() => setStep((s) => s + 1)}
            disabled={!canProceed()}
          >
            <Text style={styles.nextButtonText}>Continue →</Text>
          </Pressable>
        ) : (
          <Pressable
            style={[styles.finishButton, saving && styles.nextButtonDisabled]}
            onPress={handleFinishOnboarding}
            disabled={saving}
          >
            <Text style={styles.finishButtonText}>
              {saving ? 'Creating...' : 'Create & Invite Partner 💌'}
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  gradientHeader: {
    paddingTop: Spacing.xl + Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
    alignItems: 'center',
  },
  appLogo: { fontSize: 24, fontWeight: '700', color: Colors.text },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  scrollContent: { padding: Spacing.lg, paddingTop: Spacing.sm },
  stepContent: { gap: Spacing.md },
  stepEmoji: { fontSize: 48, textAlign: 'center' },
  stepTitle: { ...Typography.h1, color: Colors.text, textAlign: 'center' },
  stepSub: { ...Typography.body, color: Colors.textSecondary, textAlign: 'center' },
  optionList: { gap: Spacing.sm },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.card,
    borderRadius: Radii.md,
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
    ...Shadows.sm,
  },
  optionSelected: { borderColor: Colors.primary, backgroundColor: Colors.primary + '10' },
  optionText: { ...Typography.bodyMedium, color: Colors.text },
  optionTextSelected: { color: Colors.primary, fontWeight: '700' },
  optionCheck: { color: Colors.primary, fontWeight: '700', fontSize: 16 },
  yesNoRow: { flexDirection: 'row', gap: Spacing.md },
  yesNoButton: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radii.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: Spacing.sm,
    borderWidth: 2,
    borderColor: 'transparent',
    ...Shadows.sm,
  },
  yesNoSelected: { borderColor: Colors.primary, backgroundColor: Colors.primary + '10' },
  yesNoEmoji: { fontSize: 36 },
  yesNoText: { ...Typography.bodyMedium, color: Colors.text, textAlign: 'center' },
  yesNoTextSelected: { color: Colors.primary, fontWeight: '700' },
  goalGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  goalCard: {
    width: (SCREEN_WIDTH - Spacing.lg * 2 - Spacing.sm) / 2,
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
    ...Shadows.sm,
    position: 'relative',
  },
  goalCardSelected: { borderColor: Colors.primary, backgroundColor: Colors.primary + '10' },
  goalLabel: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '600' },
  goalDesc: { ...Typography.small, color: Colors.textSecondary, marginTop: 2 },
  goalCheck: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalCheckText: { fontSize: 11, color: Colors.white, fontWeight: '700' },
  summaryCard: {
    backgroundColor: Colors.card,
    borderRadius: Radii.lg,
    padding: Spacing.md,
    gap: Spacing.sm,
    ...Shadows.sm,
  },
  summaryTitle: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '700' },
  summaryItem: { ...Typography.body, color: Colors.textSecondary },
  partnerNote: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  bottomNav: {
    flexDirection: 'row',
    gap: Spacing.sm,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  prevButton: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  prevButtonText: { ...Typography.bodyMedium, color: Colors.textSecondary },
  nextButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  nextButtonDisabled: { opacity: 0.4 },
  nextButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
  finishButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  finishButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
});

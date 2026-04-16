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
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { useStore } from '@/lib/store';
import { StepIndicator } from '@/components/StepIndicator';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';
import { format, startOfWeek } from 'date-fns';

const STEP_LABELS = ['Appreciation', 'Stress', 'Temperature', 'Plans', 'Ritual'];

const GOAL_OPTIONS = [
  'communication',
  'appreciation',
  'conflict',
  'rituals',
  'reconnection',
  'physical intimacy',
  'shared goals',
];

function AppreciationStep({
  appreciations,
  onChange,
}: {
  appreciations: string[];
  onChange: (a: string[]) => void;
}) {
  const update = (i: number, val: string) => {
    const next = [...appreciations];
    next[i] = val;
    onChange(next);
  };
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Appreciation</Text>
      <Text style={styles.stepSub}>
        Share 3 specific things you appreciate about your partner this week. The more specific, the more powerful.
      </Text>
      {[0, 1, 2].map((i) => (
        <View key={i} style={styles.inputRow}>
          <Text style={styles.inputNumber}>{i + 1}.</Text>
          <TextInput
            style={[styles.input, styles.inputFlex]}
            value={appreciations[i] ?? ''}
            onChangeText={(t) => update(i, t)}
            placeholder={`Appreciation ${i + 1}...`}
            placeholderTextColor={Colors.textMuted}
            multiline
          />
        </View>
      ))}
    </View>
  );
}

function StressStep({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>External Stress</Text>
      <Text style={styles.stepSub}>
        How much is life outside your relationship affecting you both right now? Work, family, finances, health...
      </Text>
      <View style={styles.scaleRow}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
          <Pressable
            key={v}
            style={[styles.scaleButton, value === v && styles.scaleButtonActive]}
            onPress={() => onChange(v)}
          >
            <Text style={[styles.scaleText, value === v && styles.scaleTextActive]}>{v}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.scaleHint}>
        {value <= 3 ? 'Low — you have room to focus on each other' :
         value <= 6 ? 'Moderate — keep supporting each other' :
         'High — be extra gentle with each other right now'}
      </Text>
    </View>
  );
}

function TemperatureStep({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  const getLabel = () => {
    if (value <= 3) return 'Cold — needs attention';
    if (value <= 5) return 'Cool — room to grow';
    if (value <= 7) return 'Warm — doing well';
    if (value <= 9) return 'Hot — thriving';
    return 'On fire — celebrate this! 🔥';
  };

  return (
    <View style={styles.stepContent}>
      <Text style={styles.stepTitle}>Relationship Temperature</Text>
      <Text style={styles.stepSub}>
        How would you rate the overall state of your relationship this week?
      </Text>
      <View style={styles.tempDisplay}>
        <Text style={styles.tempNumber}>{value > 0 ? value : '—'}</Text>
        <Text style={styles.tempLabel}>{value > 0 ? getLabel() : 'Tap a number'}</Text>
      </View>
      <View style={styles.scaleRow}>
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
          <Pressable
            key={v}
            style={[styles.scaleButton, value === v && styles.scaleButtonActive]}
            onPress={() => onChange(v)}
          >
            <Text style={[styles.scaleText, value === v && styles.scaleTextActive]}>{v}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

export default function WeeklyCheckinScreen() {
  const { profile, couple } = useStore();
  const [step, setStep] = useState(0);
  const [appreciations, setAppreciations] = useState(['', '', '']);
  const [externalStress, setExternalStress] = useState(5);
  const [temperature, setTemperature] = useState(0);
  const [plans, setPlans] = useState('');
  const [ritual, setRitual] = useState('');
  const [saving, setSaving] = useState(false);

  const canProceed = () => {
    if (step === 0) return appreciations.filter((a) => a.trim()).length >= 1;
    if (step === 2) return temperature > 0;
    return true;
  };

  const handleFinish = async () => {
    if (!profile || !couple) {
      Alert.alert('Error', 'Not connected to a couple yet.');
      return;
    }
    setSaving(true);
    const weekStart = format(startOfWeek(new Date(), { weekStartsOn: 1 }), 'yyyy-MM-dd');
    const { error } = await supabase.from('weekly_checkins').upsert({
      couple_id: couple.id,
      user_id: profile.id,
      week_start: weekStart,
      appreciations: appreciations.filter((a) => a.trim()),
      external_stress: String(externalStress),
      relationship_temp: temperature,
      plans_next_week: plans.trim() || null,
      ritual_ideas: ritual.trim() || null,
      completed: true,
    });
    setSaving(false);
    if (error) {
      Alert.alert('Error saving', error.message);
      return;
    }
    Alert.alert(
      'Weekly check-in complete! 🌸',
      'Great work investing in your relationship this week.',
      [{ text: 'Done', onPress: () => router.back() }]
    );
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <AppreciationStep appreciations={appreciations} onChange={setAppreciations} />
        );
      case 1:
        return <StressStep value={externalStress} onChange={setExternalStress} />;
      case 2:
        return <TemperatureStep value={temperature} onChange={setTemperature} />;
      case 3:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Plans for Next Week</Text>
            <Text style={styles.stepSub}>
              What are you both looking forward to? Any shared plans or intentions?
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={plans}
              onChangeText={setPlans}
              placeholder="We want to..."
              placeholderTextColor={Colors.textMuted}
              multiline
            />
          </View>
        );
      case 4:
        return (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>Ritual Planning</Text>
            <Text style={styles.stepSub}>
              What small ritual will you commit to this week? A morning coffee together, an evening walk, a Sunday ritual...
            </Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={ritual}
              onChangeText={setRitual}
              placeholder="Our ritual for this week..."
              placeholderTextColor={Colors.textMuted}
              multiline
            />
            <View style={styles.ritualSuggestions}>
              <Text style={styles.suggestLabel}>Ideas:</Text>
              {[
                '10-min morning coffee together',
                'Phone-free dinner each night',
                'Evening walk on Wednesday',
                '6-second kiss every goodbye',
              ].map((s) => (
                <Pressable
                  key={s}
                  style={styles.suggestionChip}
                  onPress={() => setRitual(s)}
                >
                  <Text style={styles.suggestionText}>{s}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        );
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.screen}>
        {/* Top bar */}
        <View style={styles.topBar}>
          <Pressable onPress={() => router.back()} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </Pressable>
          <Text style={styles.topTitle}>Weekly Check-In</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.progressContainer}>
          <StepIndicator total={5} current={step} labels={STEP_LABELS} />
        </View>

        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {renderStep()}
          <View style={{ height: Spacing.xl }} />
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
          {step < 4 ? (
            <Pressable
              style={[styles.nextButton, !canProceed() && styles.nextButtonDisabled]}
              onPress={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
            >
              <Text style={styles.nextButtonText}>Next →</Text>
            </Pressable>
          ) : (
            <Pressable
              style={[styles.finishButton, saving && styles.nextButtonDisabled]}
              onPress={handleFinish}
              disabled={saving}
            >
              <Text style={styles.finishButtonText}>
                {saving ? 'Saving...' : 'Complete ✓'}
              </Text>
            </Pressable>
          )}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Spacing.xl + Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  },
  closeButton: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  closeText: { fontSize: 18, color: Colors.textSecondary },
  topTitle: { ...Typography.h3, color: Colors.text },
  progressContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.background,
  },
  scrollContent: { padding: Spacing.lg, paddingTop: Spacing.sm },
  stepContent: { gap: Spacing.md },
  stepTitle: { ...Typography.h1, color: Colors.text },
  stepSub: { ...Typography.body, color: Colors.textSecondary },
  inputRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.xs },
  inputNumber: { ...Typography.h3, color: Colors.primary, paddingTop: Spacing.sm + 2 },
  inputFlex: { flex: 1 },
  input: {
    backgroundColor: Colors.card,
    borderRadius: Radii.md,
    padding: Spacing.sm + 2,
    ...Typography.body,
    color: Colors.text,
    ...Shadows.sm,
  },
  textArea: { minHeight: 100, textAlignVertical: 'top' },
  scaleRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    flexWrap: 'wrap',
  },
  scaleButton: {
    width: 44,
    height: 44,
    borderRadius: Radii.sm,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  scaleButtonActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary + '18',
  },
  scaleText: { ...Typography.bodyMedium, color: Colors.textSecondary },
  scaleTextActive: { color: Colors.primary, fontWeight: '700' },
  scaleHint: { ...Typography.small, color: Colors.textSecondary, fontStyle: 'italic' },
  tempDisplay: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
    gap: Spacing.xs,
  },
  tempNumber: { fontSize: 64, fontWeight: '700', color: Colors.primary },
  tempLabel: { ...Typography.body, color: Colors.textSecondary },
  ritualSuggestions: { gap: Spacing.xs },
  suggestLabel: { ...Typography.smallMedium, color: Colors.textMuted },
  suggestionChip: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  suggestionText: { ...Typography.small, color: Colors.textSecondary },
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
    backgroundColor: Colors.secondary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  finishButtonText: { ...Typography.bodyMedium, color: Colors.white, fontWeight: '700' },
});

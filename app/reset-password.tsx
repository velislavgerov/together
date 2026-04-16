import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { supabase } from '@/lib/supabase';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

export default function ResetPasswordScreen() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);

  useEffect(() => {
    // With detectSessionInUrl: true on web, Supabase parses the URL hash and fires
    // PASSWORD_RECOVERY when the user arrives via the reset email link.
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setSessionReady(true);
      } else if (event === 'SIGNED_IN' && session) {
        // Fallback: also accept a regular sign-in event (the session was already set)
        setSessionReady(true);
      }
    });

    // In case the session was already detected before this component mounted
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) setSessionReady(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleUpdatePassword = async () => {
    if (!password.trim()) {
      Alert.alert('Enter password', 'Please enter a new password.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Weak password', 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Passwords don't match", 'Please check your passwords.');
      return;
    }

    setIsLoading(true);
    const { error } = await supabase.auth.updateUser({ password });
    setIsLoading(false);

    if (error) {
      Alert.alert('Error', error.message);
      return;
    }

    Alert.alert(
      'Password updated',
      'Your password has been updated successfully.',
      [{ text: 'Continue', onPress: () => router.replace('/(app)/(tabs)') }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.topSection}>
          <Text style={styles.logo}>💑</Text>
          <Text style={styles.appName}>together</Text>
          <Text style={styles.tagline}>A daily practice of love</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Set new password</Text>
          <Text style={styles.subtitle}>Choose a new password for your account.</Text>

          {!sessionReady ? (
            <Text style={styles.waiting}>Verifying reset link...</Text>
          ) : (
            <View style={styles.fields}>
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>New password</Text>
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="At least 6 characters"
                  placeholderTextColor={Colors.textMuted}
                  secureTextEntry
                  textContentType="newPassword"
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Confirm password</Text>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Same password again"
                  placeholderTextColor={Colors.textMuted}
                  secureTextEntry
                  textContentType="newPassword"
                />
              </View>

              <Pressable
                style={[styles.button, isLoading && styles.buttonDisabled]}
                onPress={handleUpdatePassword}
                disabled={isLoading}
              >
                <Text style={styles.buttonText}>
                  {isLoading ? 'Updating...' : 'Update password'}
                </Text>
              </Pressable>
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: Colors.background },
  container: {
    flexGrow: 1,
    padding: Spacing.lg,
    justifyContent: 'center',
    gap: Spacing.xl,
  },
  topSection: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  logo: { fontSize: 56 },
  appName: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text,
    letterSpacing: -1,
  },
  tagline: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontStyle: 'italic',
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radii.xl,
    padding: Spacing.lg,
    ...Shadows.md,
    gap: Spacing.md,
  },
  title: {
    ...Typography.h2,
    color: Colors.text,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: -Spacing.xs,
  },
  waiting: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    paddingVertical: Spacing.md,
  },
  fields: { gap: Spacing.sm },
  field: { gap: 6 },
  fieldLabel: {
    ...Typography.smallMedium,
    color: Colors.textSecondary,
  },
  input: {
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    ...Typography.body,
    color: Colors.text,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: Radii.md,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    ...Shadows.sm,
  },
  buttonDisabled: { opacity: 0.6 },
  buttonText: {
    ...Typography.bodyMedium,
    color: Colors.white,
    fontWeight: '700',
  },
});

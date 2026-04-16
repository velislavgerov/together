import React, { useState, useRef } from 'react';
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
import { useStore } from '@/lib/store';
import { Colors, Radii, Shadows, Spacing, Typography } from '@/constants/theme';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const SUGGESTED_PROMPTS = [
  "Help me say something without sounding critical",
  "We had a disagreement about household responsibilities",
  "How can I show more appreciation?",
  "My partner feels distant lately — what should I do?",
  "We're not communicating well right now",
  "How do we create more rituals together?",
];

const INITIAL_MESSAGE: Message = {
  id: '0',
  role: 'assistant',
  content:
    "Hi there 💛 I'm your relationship coach, grounded in Gottman Method principles.\n\nI'm here to help you navigate communication challenges, strengthen your connection, and work through conflict in a healthy way.\n\nWhat's on your mind today?",
};

export default function AICoachScreen() {
  const { profile, partner } = useStore();
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<ScrollView>(null);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      // This endpoint will be wired to an edge function
      const response = await fetch(
        `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/ai-coach`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({
            messages: [...messages, userMessage].map((m) => ({
              role: m.role,
              content: m.content,
            })),
            context: {
              userName: profile?.display_name,
              partnerName: partner?.display_name,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Edge function not available yet');
      }

      const data = await response.json();
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      // Placeholder response until edge function is wired
      const placeholderMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          "I heard you. The AI coach feature will be fully active once the backend is connected.\n\nIn the meantime, here's a Gottman reminder: In any conflict, try to distinguish between your feelings and your interpretation of your partner's intent. Lead with 'I feel...' rather than 'You always...'",
      };
      setMessages((prev) => [...prev, placeholderMessage]);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
    >
      <View style={styles.screen}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backText}>←</Text>
          </Pressable>
          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>Relationship Coach</Text>
            <Text style={styles.headerSub}>Gottman-informed guidance</Text>
          </View>
          <View style={styles.headerAvatar}>
            <Text style={{ fontSize: 22 }}>🤖</Text>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          style={styles.messageList}
          contentContainerStyle={styles.messageContent}
          onContentSizeChange={() => scrollRef.current?.scrollToEnd({ animated: false })}
        >
          {messages.map((msg) => (
            <View
              key={msg.id}
              style={[
                styles.messageBubble,
                msg.role === 'user' ? styles.userBubble : styles.assistantBubble,
              ]}
            >
              <Text
                style={[
                  styles.messageText,
                  msg.role === 'user' ? styles.userText : styles.assistantText,
                ]}
              >
                {msg.content}
              </Text>
            </View>
          ))}
          {isLoading && (
            <View style={styles.assistantBubble}>
              <Text style={styles.typingIndicator}>●●●</Text>
            </View>
          )}
          <View style={{ height: Spacing.lg }} />
        </ScrollView>

        {/* Suggested prompts — only show initially */}
        {messages.length <= 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.suggestionsScroll}
            contentContainerStyle={styles.suggestionsContent}
          >
            {SUGGESTED_PROMPTS.map((prompt) => (
              <Pressable
                key={prompt}
                style={styles.suggestionChip}
                onPress={() => sendMessage(prompt)}
              >
                <Text style={styles.suggestionText}>{prompt}</Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {/* Input */}
        <View style={styles.inputRow}>
          <TextInput
            style={styles.textInput}
            value={input}
            onChangeText={setInput}
            placeholder="Ask your coach..."
            placeholderTextColor={Colors.textMuted}
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(input)}
          />
          <Pressable
            style={[styles.sendButton, (!input.trim() || isLoading) && styles.sendButtonDisabled]}
            onPress={() => sendMessage(input)}
            disabled={!input.trim() || isLoading}
          >
            <Text style={styles.sendIcon}>↑</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Spacing.xl + Spacing.lg,
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    backgroundColor: Colors.card,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    gap: Spacing.sm,
  },
  backButton: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backText: { fontSize: 22, color: Colors.primary },
  headerCenter: { flex: 1 },
  headerTitle: { ...Typography.bodyMedium, color: Colors.text, fontWeight: '700' },
  headerSub: { ...Typography.caption, color: Colors.textMuted },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.backgroundSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  messageList: { flex: 1 },
  messageContent: { padding: Spacing.md, gap: Spacing.sm },
  messageBubble: {
    maxWidth: '82%',
    borderRadius: Radii.lg,
    padding: Spacing.sm + 2,
  },
  userBubble: {
    backgroundColor: Colors.primary,
    alignSelf: 'flex-end',
    borderBottomRightRadius: 4,
  },
  assistantBubble: {
    backgroundColor: Colors.card,
    alignSelf: 'flex-start',
    borderBottomLeftRadius: 4,
    ...Shadows.sm,
  },
  messageText: { ...Typography.body, lineHeight: 22 },
  userText: { color: Colors.white },
  assistantText: { color: Colors.text },
  typingIndicator: { color: Colors.textMuted, letterSpacing: 4, padding: Spacing.xs },
  suggestionsScroll: { flexGrow: 0 },
  suggestionsContent: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
  },
  suggestionChip: {
    backgroundColor: Colors.card,
    borderRadius: Radii.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.sm,
  },
  suggestionText: { ...Typography.small, color: Colors.textSecondary },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: Spacing.xs,
    padding: Spacing.sm,
    paddingBottom: Platform.OS === 'ios' ? Spacing.xl : Spacing.sm,
    backgroundColor: Colors.card,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  textInput: {
    flex: 1,
    backgroundColor: Colors.backgroundSecondary,
    borderRadius: Radii.lg,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.sm,
    ...Typography.body,
    color: Colors.text,
    maxHeight: 120,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.sm,
  },
  sendButtonDisabled: { opacity: 0.4 },
  sendIcon: { fontSize: 18, color: Colors.white, fontWeight: '700' },
});

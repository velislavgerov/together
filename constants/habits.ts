export type GottmanPillar =
  | 'Love Maps'
  | 'Fondness & Admiration'
  | 'Turn Toward'
  | 'Positive Perspective'
  | 'Manage Conflict'
  | 'Make Life Dreams Come True'
  | 'Create Shared Meaning';

export interface Habit {
  id: string;
  pillar: GottmanPillar;
  title: string;
  description: string;
  icon: string;
  durationMinutes: number;
}

export const HABITS: Habit[] = [
  // Love Maps
  {
    id: 'lm-1',
    pillar: 'Love Maps',
    title: "Ask about their dream",
    description: "Ask your partner: 'What's the biggest dream you're holding right now?' Listen without judgment.",
    icon: '🗺️',
    durationMinutes: 10,
  },
  {
    id: 'lm-2',
    pillar: 'Love Maps',
    title: "Check in on their stress",
    description: "Ask: 'What's weighing on you most this week?' Then just listen — no problem-solving unless they ask.",
    icon: '💬',
    durationMinutes: 5,
  },
  {
    id: 'lm-3',
    pillar: 'Love Maps',
    title: "Learn something new",
    description: "Ask one question you don't know the answer to about your partner's inner world — hopes, fears, or favorites.",
    icon: '🔍',
    durationMinutes: 5,
  },
  {
    id: 'lm-4',
    pillar: 'Love Maps',
    title: "Childhood story",
    description: "Share a childhood memory that shaped you. Ask your partner to share one too.",
    icon: '📖',
    durationMinutes: 15,
  },
  {
    id: 'lm-5',
    pillar: 'Love Maps',
    title: "Current obsessions",
    description: "Ask: 'What's something you've been thinking about a lot lately?' Be curious, not corrective.",
    icon: '✨',
    durationMinutes: 5,
  },
  {
    id: 'lm-6',
    pillar: 'Love Maps',
    title: "Fears check-in",
    description: "Share one thing you're quietly worried about right now. Ask them to do the same. Hold the space.",
    icon: '🫂',
    durationMinutes: 10,
  },
  {
    id: 'lm-7',
    pillar: 'Love Maps',
    title: "Who matters to them?",
    description: "Ask: 'Is there someone in your life you've been thinking about or wanting to reconnect with?'",
    icon: '👥',
    durationMinutes: 5,
  },

  // Fondness & Admiration
  {
    id: 'fa-1',
    pillar: 'Fondness & Admiration',
    title: "Admiration out loud",
    description: "Tell your partner one specific thing you admire about them — not what they do, but who they are.",
    icon: '💛',
    durationMinutes: 2,
  },
  {
    id: 'fa-2',
    pillar: 'Fondness & Admiration',
    title: "Favorite memory",
    description: "Share a favorite memory you have together. Tell them why it still makes you smile.",
    icon: '🌅',
    durationMinutes: 5,
  },
  {
    id: 'fa-3',
    pillar: 'Fondness & Admiration',
    title: "Gratitude note",
    description: "Write or say 3 specific things you're grateful for about your partner today.",
    icon: '🙏',
    durationMinutes: 3,
  },
  {
    id: 'fa-4',
    pillar: 'Fondness & Admiration',
    title: "Notice something",
    description: "Pay attention to one small thing your partner does today that you normally take for granted. Tell them you noticed.",
    icon: '👀',
    durationMinutes: 2,
  },
  {
    id: 'fa-5',
    pillar: 'Fondness & Admiration',
    title: "Strength spotlight",
    description: "Tell your partner about a strength you see in them that they might not see in themselves.",
    icon: '🌟',
    durationMinutes: 3,
  },
  {
    id: 'fa-6',
    pillar: 'Fondness & Admiration',
    title: "First impression",
    description: "Tell your partner what you first noticed about them — physically, emotionally, or energetically.",
    icon: '💫',
    durationMinutes: 5,
  },

  // Turn Toward
  {
    id: 'tt-1',
    pillar: 'Turn Toward',
    title: "Phone-free 10 minutes",
    description: "Put both phones face-down for 10 minutes. Just be together — talk, sit in silence, whatever feels right.",
    icon: '📵',
    durationMinutes: 10,
  },
  {
    id: 'tt-2',
    pillar: 'Turn Toward',
    title: "The 6-second kiss",
    description: "Kiss for at least 6 seconds — long enough to actually feel it. Do it before you part ways today.",
    icon: '💋',
    durationMinutes: 1,
  },
  {
    id: 'tt-3',
    pillar: 'Turn Toward',
    title: "A real hug",
    description: "Hug each other for 20 seconds. Let yourself fully relax into it.",
    icon: '🤗',
    durationMinutes: 1,
  },
  {
    id: 'tt-4',
    pillar: 'Turn Toward',
    title: "Say yes to a bid",
    description: "Notice one 'bid for connection' today — a comment, a glance, a sigh — and respond to it with full attention.",
    icon: '🤝',
    durationMinutes: 5,
  },
  {
    id: 'tt-5',
    pillar: 'Turn Toward',
    title: "Greet like you mean it",
    description: "When you see your partner today, stop what you're doing, make eye contact, and give them a real greeting.",
    icon: '🌸',
    durationMinutes: 2,
  },
  {
    id: 'tt-6',
    pillar: 'Turn Toward',
    title: "Share a meal, actually",
    description: "Eat one meal together with no screens. Ask: 'How was your day?' and really listen.",
    icon: '🍽️',
    durationMinutes: 20,
  },
  {
    id: 'tt-7',
    pillar: 'Turn Toward',
    title: "Reunion ritual",
    description: "When you get home or reconnect today, take 2 minutes to decompress stress before diving into logistics.",
    icon: '🏠',
    durationMinutes: 2,
  },

  // Positive Perspective
  {
    id: 'pp-1',
    pillar: 'Positive Perspective',
    title: "Assume good intent",
    description: "When your partner does something annoying today, try giving them the most charitable interpretation possible.",
    icon: '💝',
    durationMinutes: 2,
  },
  {
    id: 'pp-2',
    pillar: 'Positive Perspective',
    title: "Reframe the moment",
    description: "Think of one recent conflict or irritation. Try to find something you can genuinely appreciate about your partner's perspective.",
    icon: '🔄',
    durationMinutes: 5,
  },

  // Manage Conflict
  {
    id: 'mc-1',
    pillar: 'Manage Conflict',
    title: "Soft startup practice",
    description: "If there's something bothering you, practice saying it with: 'I feel... when... I need...' — no blame, just your experience.",
    icon: '🕊️',
    durationMinutes: 5,
  },
  {
    id: 'mc-2',
    pillar: 'Manage Conflict',
    title: "Repair attempt",
    description: "Is there a small tension between you? Use a repair phrase today: 'I feel defensive — can we slow down?' or 'I'm sorry.'",
    icon: '🩹',
    durationMinutes: 5,
  },

  // Make Life Dreams Come True
  {
    id: 'ml-1',
    pillar: 'Make Life Dreams Come True',
    title: "Dream mapping",
    description: "Ask: 'What's something you've always wanted to do or experience that we haven't talked about lately?'",
    icon: '🌈',
    durationMinutes: 10,
  },
  {
    id: 'ml-2',
    pillar: 'Make Life Dreams Come True',
    title: "Support their goal",
    description: "Ask your partner what they're working toward right now. Offer one specific way you can support them.",
    icon: '🚀',
    durationMinutes: 5,
  },
  {
    id: 'ml-3',
    pillar: 'Make Life Dreams Come True',
    title: "Bucket list",
    description: "Each of you share one thing on your personal bucket list. See if any overlap — plan to do one together.",
    icon: '📋',
    durationMinutes: 10,
  },

  // Create Shared Meaning
  {
    id: 'sm-1',
    pillar: 'Create Shared Meaning',
    title: "Plan something together",
    description: "Make a small plan for this weekend — even something simple. Having something to look forward to matters.",
    icon: '📅',
    durationMinutes: 5,
  },
  {
    id: 'sm-2',
    pillar: 'Create Shared Meaning',
    title: "Your relationship story",
    description: "Reminisce about how you got together. What were the turning points? What made you choose each other?",
    icon: '📚',
    durationMinutes: 15,
  },
  {
    id: 'sm-3',
    pillar: 'Create Shared Meaning',
    title: "Create a ritual",
    description: "Invent or reinforce a small daily ritual — a goodbye kiss, a coffee-together moment, a bedtime check-in.",
    icon: '✨',
    durationMinutes: 5,
  },
  {
    id: 'sm-4',
    pillar: 'Create Shared Meaning',
    title: "Values alignment",
    description: "Ask: 'What are the 3 things you most want our relationship to stand for?' Share yours too.",
    icon: '⚖️',
    durationMinutes: 10,
  },
  {
    id: 'sm-5',
    pillar: 'Create Shared Meaning',
    title: "Shared goal",
    description: "Identify one goal you're working toward together — financial, creative, family, health. Acknowledge the progress.",
    icon: '🎯',
    durationMinutes: 5,
  },
];

export function getTodayHabit(): Habit {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return HABITS[dayOfYear % HABITS.length];
}

export type RepairCategory =
  | 'Accountability'
  | 'Understanding'
  | 'De-escalation'
  | 'Feelings'
  | 'Connection'
  | 'Needs';

export interface RepairPhrase {
  id: string;
  category: RepairCategory;
  phrase: string;
  note?: string;
}

export const REPAIR_PHRASES: RepairPhrase[] = [
  // Accountability
  {
    id: 'acc-1',
    category: 'Accountability',
    phrase: "I'm sorry. That was wrong of me.",
    note: "Simple, direct accountability without over-explaining.",
  },
  {
    id: 'acc-2',
    category: 'Accountability',
    phrase: "I can see my part in this.",
    note: "Acknowledges shared responsibility.",
  },
  {
    id: 'acc-3',
    category: 'Accountability',
    phrase: "I was out of line. I apologize.",
  },
  {
    id: 'acc-4',
    category: 'Accountability',
    phrase: "That came out wrong. Let me try again.",
  },
  {
    id: 'acc-5',
    category: 'Accountability',
    phrase: "I didn't mean it that way. I'm sorry it landed like that.",
  },

  // Understanding
  {
    id: 'und-1',
    category: 'Understanding',
    phrase: "Help me understand what you're feeling.",
    note: "Opens space for them to share.",
  },
  {
    id: 'und-2',
    category: 'Understanding',
    phrase: "What I'm hearing is... is that right?",
    note: "Reflect back what you heard to check understanding.",
  },
  {
    id: 'und-3',
    category: 'Understanding',
    phrase: "Let me try to understand your perspective.",
  },
  {
    id: 'und-4',
    category: 'Understanding',
    phrase: "I want to get this right. Can you tell me more?",
  },
  {
    id: 'und-5',
    category: 'Understanding',
    phrase: "That makes sense from where you're standing.",
    note: "Validation without necessarily agreeing.",
  },

  // De-escalation
  {
    id: 'de-1',
    category: 'De-escalation',
    phrase: "Can we start over?",
    note: "The reset button — no blame attached.",
  },
  {
    id: 'de-2',
    category: 'De-escalation',
    phrase: "I need a few minutes to calm down. Can we pause?",
    note: "Physiological flooding makes resolution impossible — it's okay to pause.",
  },
  {
    id: 'de-3',
    category: 'De-escalation',
    phrase: "We're on the same team here.",
  },
  {
    id: 'de-4',
    category: 'De-escalation',
    phrase: "This feels too heated. Can we slow down?",
  },
  {
    id: 'de-5',
    category: 'De-escalation',
    phrase: "I don't want to fight. I want to understand.",
  },
  {
    id: 'de-6',
    category: 'De-escalation',
    phrase: "Let's take a break and come back to this.",
  },

  // Feelings
  {
    id: 'feel-1',
    category: 'Feelings',
    phrase: "I feel... when... because...",
    note: "The XYZ formula — share your experience without blame.",
  },
  {
    id: 'feel-2',
    category: 'Feelings',
    phrase: "What are you feeling right now?",
    note: "Turn toward their emotional experience.",
  },
  {
    id: 'feel-3',
    category: 'Feelings',
    phrase: "I'm feeling overwhelmed and I need a moment.",
  },
  {
    id: 'feel-4',
    category: 'Feelings',
    phrase: "I feel hurt, not angry. Can I share that?",
  },
  {
    id: 'feel-5',
    category: 'Feelings',
    phrase: "I'm feeling disconnected from you right now.",
  },

  // Connection
  {
    id: 'con-1',
    category: 'Connection',
    phrase: "I love you and I hate that we're fighting.",
  },
  {
    id: 'con-2',
    category: 'Connection',
    phrase: "Even when this is hard, I'm glad it's you.",
  },
  {
    id: 'con-3',
    category: 'Connection',
    phrase: "You matter more to me than winning this argument.",
  },
  {
    id: 'con-4',
    category: 'Connection',
    phrase: "Can I hold your hand while we talk?",
    note: "Physical touch can reduce cortisol during conflict.",
  },

  // Needs
  {
    id: 'need-1',
    category: 'Needs',
    phrase: "What do you need from me right now?",
    note: "Directly asking is more effective than guessing.",
  },
  {
    id: 'need-2',
    category: 'Needs',
    phrase: "I need to feel heard before I can move forward.",
  },
  {
    id: 'need-3',
    category: 'Needs',
    phrase: "I need some reassurance right now.",
  },
  {
    id: 'need-4',
    category: 'Needs',
    phrase: "What would help you feel better right now?",
  },
];

export const REPAIR_CATEGORIES: RepairCategory[] = [
  'De-escalation',
  'Accountability',
  'Understanding',
  'Feelings',
  'Connection',
  'Needs',
];

export function getPhrasesByCategory(category: RepairCategory): RepairPhrase[] {
  return REPAIR_PHRASES.filter((p) => p.category === category);
}

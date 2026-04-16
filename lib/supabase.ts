import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL ?? '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: Platform.OS === 'web',
  },
});

// ─── Shared types ──────────────────────────────────────────────────────────

export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

type Rel = {
  foreignKeyName: string;
  columns: string[];
  isOneToOne: boolean;
  referencedRelation: string;
  referencedColumns: string[];
};

// ─── Database schema matching deployed Supabase project ────────────────────

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          display_name: string;
          avatar_url: string | null;
          couple_id: string | null;
          onboarding_completed: boolean;
          notification_preferences: Json | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          display_name: string;
          avatar_url?: string | null;
          couple_id?: string | null;
          onboarding_completed?: boolean;
          notification_preferences?: Json | null;
        };
        Update: {
          display_name?: string;
          avatar_url?: string | null;
          couple_id?: string | null;
          onboarding_completed?: boolean;
          notification_preferences?: Json | null;
          updated_at?: string;
        };
        Relationships: Rel[];
      };
      couples: {
        Row: {
          id: string;
          partner_a: string;
          partner_b: string | null;
          relationship_stage: string | null;
          living_together: boolean;
          long_distance: boolean;
          goals: string[];
          health_score: number;
          streak_count: number;
          streak_last_date: string | null;
          timezone: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          partner_a: string;
          partner_b?: string | null;
          relationship_stage?: string | null;
          living_together?: boolean;
          long_distance?: boolean;
          goals?: string[];
          health_score?: number;
          streak_count?: number;
          streak_last_date?: string | null;
          timezone?: string | null;
        };
        Update: {
          partner_b?: string | null;
          relationship_stage?: string | null;
          living_together?: boolean;
          long_distance?: boolean;
          goals?: string[];
          health_score?: number;
          streak_count?: number;
          streak_last_date?: string | null;
          timezone?: string | null;
          updated_at?: string;
        };
        Relationships: Rel[];
      };
      invites: {
        Row: {
          id: string;
          couple_id: string;
          invited_by: string;
          invite_code: string;
          status: string;
          expires_at: string;
          accepted_by: string | null;
          created_at: string;
        };
        Insert: {
          couple_id: string;
          invited_by: string;
          invite_code: string;
          status?: string;
          expires_at: string;
          accepted_by?: string | null;
        };
        Update: {
          status?: string;
          accepted_by?: string | null;
        };
        Relationships: Rel[];
      };
      checkins: {
        Row: {
          id: string;
          couple_id: string;
          user_id: string;
          check_date: string;
          connection_score: number;
          stress_level: number;
          share_text: string | null;
          appreciation_text: string | null;
          created_at: string;
        };
        Insert: {
          couple_id: string;
          user_id: string;
          check_date: string;
          connection_score: number;
          stress_level: number;
          share_text?: string | null;
          appreciation_text?: string | null;
        };
        Update: {
          connection_score?: number;
          stress_level?: number;
          share_text?: string | null;
          appreciation_text?: string | null;
        };
        Relationships: Rel[];
      };
      weekly_checkins: {
        Row: {
          id: string;
          couple_id: string;
          user_id: string;
          week_start: string;
          appreciations: string[];
          external_stress: string | null;
          relationship_temp: number;
          plans_next_week: string | null;
          ritual_ideas: string | null;
          completed: boolean;
          created_at: string;
        };
        Insert: {
          couple_id: string;
          user_id: string;
          week_start: string;
          appreciations?: string[];
          external_stress?: string | null;
          relationship_temp?: number;
          plans_next_week?: string | null;
          ritual_ideas?: string | null;
          completed?: boolean;
        };
        Update: {
          appreciations?: string[];
          external_stress?: string | null;
          relationship_temp?: number;
          plans_next_week?: string | null;
          ritual_ideas?: string | null;
          completed?: boolean;
        };
        Relationships: Rel[];
      };
      appreciations: {
        Row: {
          id: string;
          couple_id: string;
          from_user: string;
          to_user: string;
          message: string;
          seen: boolean;
          appreciation_date: string;
          created_at: string;
        };
        Insert: {
          couple_id: string;
          from_user: string;
          to_user: string;
          message: string;
          seen?: boolean;
          appreciation_date: string;
        };
        Update: {
          seen?: boolean;
        };
        Relationships: Rel[];
      };
      habit_completions: {
        Row: {
          id: string;
          couple_id: string;
          user_id: string;
          habit_key: string;
          pillar: string;
          completion_date: string;
          created_at: string;
        };
        Insert: {
          couple_id: string;
          user_id: string;
          habit_key: string;
          pillar: string;
          completion_date: string;
        };
        Update: Record<string, never>;
        Relationships: Rel[];
      };
      conflict_logs: {
        Row: {
          id: string;
          couple_id: string;
          initiated_by: string;
          trigger_description: string | null;
          cool_off_used: boolean;
          cool_off_duration_minutes: number | null;
          repair_phrases_used: string[];
          resolution_notes: string | null;
          resolved: boolean;
          partner_a_feeling: string | null;
          partner_b_feeling: string | null;
          partner_a_need: string | null;
          partner_b_need: string | null;
          created_at: string;
          resolved_at: string | null;
        };
        Insert: {
          couple_id: string;
          initiated_by: string;
          trigger_description?: string | null;
          cool_off_used?: boolean;
          cool_off_duration_minutes?: number | null;
          repair_phrases_used?: string[];
          resolution_notes?: string | null;
          resolved?: boolean;
          partner_a_feeling?: string | null;
          partner_b_feeling?: string | null;
          partner_a_need?: string | null;
          partner_b_need?: string | null;
        };
        Update: {
          cool_off_used?: boolean;
          cool_off_duration_minutes?: number | null;
          repair_phrases_used?: string[];
          resolution_notes?: string | null;
          resolved?: boolean;
          partner_a_feeling?: string | null;
          partner_b_feeling?: string | null;
          partner_a_need?: string | null;
          partner_b_need?: string | null;
          resolved_at?: string | null;
        };
        Relationships: Rel[];
      };
      goals: {
        Row: {
          id: string;
          couple_id: string;
          created_by: string;
          title: string;
          description: string | null;
          category: string | null;
          target_date: string | null;
          completed: boolean;
          completed_at: string | null;
          created_at: string;
        };
        Insert: {
          couple_id: string;
          created_by: string;
          title: string;
          description?: string | null;
          category?: string | null;
          target_date?: string | null;
          completed?: boolean;
        };
        Update: {
          title?: string;
          description?: string | null;
          category?: string | null;
          target_date?: string | null;
          completed?: boolean;
          completed_at?: string | null;
        };
        Relationships: Rel[];
      };
      ai_conversations: {
        Row: {
          id: string;
          user_id: string;
          couple_id: string | null;
          messages: Json;
          summary: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id: string;
          couple_id?: string | null;
          messages?: Json;
          summary?: string | null;
        };
        Update: {
          messages?: Json;
          summary?: string | null;
          updated_at?: string;
        };
        Relationships: Rel[];
      };
      monthly_reflections: {
        Row: {
          id: string;
          couple_id: string;
          user_id: string;
          month: string;
          what_improved: string | null;
          what_was_difficult: string | null;
          want_more_of: string | null;
          health_score_snapshot: number | null;
          created_at: string;
        };
        Insert: {
          couple_id: string;
          user_id: string;
          month: string;
          what_improved?: string | null;
          what_was_difficult?: string | null;
          want_more_of?: string | null;
          health_score_snapshot?: number | null;
        };
        Update: {
          what_improved?: string | null;
          what_was_difficult?: string | null;
          want_more_of?: string | null;
          health_score_snapshot?: number | null;
        };
        Relationships: Rel[];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

// Convenience row types
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Couple = Database['public']['Tables']['couples']['Row'];
export type Invite = Database['public']['Tables']['invites']['Row'];
export type Checkin = Database['public']['Tables']['checkins']['Row'];
export type WeeklyCheckin = Database['public']['Tables']['weekly_checkins']['Row'];
export type Appreciation = Database['public']['Tables']['appreciations']['Row'];
export type HabitCompletion = Database['public']['Tables']['habit_completions']['Row'];
export type ConflictLog = Database['public']['Tables']['conflict_logs']['Row'];
export type Goal = Database['public']['Tables']['goals']['Row'];
export type AIConversation = Database['public']['Tables']['ai_conversations']['Row'];
export type MonthlyReflection = Database['public']['Tables']['monthly_reflections']['Row'];

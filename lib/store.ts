import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';
import { supabase, Profile, Couple, Checkin, Invite } from './supabase';
import { getTodayHabit, Habit } from '@/constants/habits';
import { format, addDays } from 'date-fns';

interface AppState {
  // Auth
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  partner: Profile | null;
  couple: Couple | null;
  invite: Invite | null;
  isLoading: boolean;
  isInitialized: boolean;

  // Daily
  todayHabit: Habit;
  todayCheckin: Checkin | null;
  partnerCheckin: Checkin | null;
  checkInDone: boolean;
  streakCount: number;
  healthScore: number;

  // Actions — auth
  initialize: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, displayName: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;

  // Actions — data
  fetchProfile: () => Promise<void>;
  fetchPartner: () => Promise<void>;
  fetchCouple: () => Promise<void>;
  fetchInvite: () => Promise<void>;
  fetchDailyContent: () => Promise<void>;

  // Actions — features
  submitCheckIn: (data: {
    connection_score: number;
    stress_level: number;
    share_text: string;
    appreciation_text: string;
  }) => Promise<{ error: string | null }>;
  submitAppreciation: (message: string) => Promise<{ error: string | null }>;
  completeHabit: (habitKey: string, pillar: string) => Promise<{ error: string | null }>;
  createCouple: (opts: {
    relationshipStage: string | null;
    livingTogether: boolean;
    longDistance: boolean;
    goals: string[];
  }) => Promise<{ error: string | null }>;
  createInvite: () => Promise<{ error: string | null; code?: string }>;
  acceptInvite: (code: string) => Promise<{ error: string | null }>;
}

export const useStore = create<AppState>((set, get) => ({
  user: null,
  session: null,
  profile: null,
  partner: null,
  couple: null,
  invite: null,
  isLoading: false,
  isInitialized: false,
  todayHabit: getTodayHabit(),
  todayCheckin: null,
  partnerCheckin: null,
  checkInDone: false,
  streakCount: 0,
  healthScore: 0,

  initialize: async () => {
    const { data } = await supabase.auth.getSession();
    if (data.session) {
      set({ session: data.session, user: data.session.user });
      await get().fetchProfile();
    }
    set({ isInitialized: true });

    supabase.auth.onAuthStateChange(async (_event, session) => {
      set({ session, user: session?.user ?? null });
      if (session) {
        await get().fetchProfile();
      } else {
        set({
          profile: null,
          partner: null,
          couple: null,
          invite: null,
          todayCheckin: null,
          partnerCheckin: null,
          checkInDone: false,
          streakCount: 0,
          healthScore: 0,
        });
      }
    });
  },

  signIn: async (email, password) => {
    set({ isLoading: true });
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    set({ isLoading: false });
    if (error) return { error: error.message };
    await get().fetchProfile();
    return { error: null };
  },

  signUp: async (email, password, displayName) => {
    set({ isLoading: true });
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
      },
    });
    if (error) {
      set({ isLoading: false });
      return { error: error.message };
    }
    if (data.user) {
      const { error: profileError } = await supabase.from('profiles').insert({
        id: data.user.id,
        display_name: displayName,
      });
      if (profileError) {
        set({ isLoading: false });
        return { error: profileError.message };
      }
    }
    set({ isLoading: false });
    return { error: null };
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({
      user: null,
      session: null,
      profile: null,
      partner: null,
      couple: null,
      invite: null,
      todayCheckin: null,
      partnerCheckin: null,
      checkInDone: false,
      streakCount: 0,
      healthScore: 0,
    });
  },

  fetchProfile: async () => {
    const { user } = get();
    if (!user) return;
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();
    if (data) {
      set({ profile: data });
      if (data.couple_id) {
        await get().fetchCouple();
      }
    }
  },

  fetchPartner: async () => {
    const { couple, user } = get();
    if (!couple) return;
    const partnerId = couple.partner_a === user?.id ? couple.partner_b : couple.partner_a;
    if (!partnerId) return;
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', partnerId)
      .single();
    if (data) set({ partner: data });
  },

  fetchCouple: async () => {
    const { profile } = get();
    if (!profile?.couple_id) return;
    const { data } = await supabase
      .from('couples')
      .select('*')
      .eq('id', profile.couple_id)
      .single();
    if (data) {
      set({ couple: data, streakCount: data.streak_count, healthScore: data.health_score });
      await Promise.all([get().fetchPartner(), get().fetchDailyContent(), get().fetchInvite()]);
    }
  },

  fetchInvite: async () => {
    const { couple } = get();
    if (!couple) return;
    const { data } = await supabase
      .from('invites')
      .select('*')
      .eq('couple_id', couple.id)
      .eq('status', 'pending')
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    set({ invite: data ?? null });
  },

  fetchDailyContent: async () => {
    const { user, couple } = get();
    if (!user || !couple) return;
    const today = format(new Date(), 'yyyy-MM-dd');

    const { data: myCheckin } = await supabase
      .from('checkins')
      .select('*')
      .eq('user_id', user.id)
      .eq('couple_id', couple.id)
      .eq('check_date', today)
      .maybeSingle();

    const partnerId = couple.partner_a === user.id ? couple.partner_b : couple.partner_a;
    let partnerCheckin: Checkin | null = null;
    if (partnerId) {
      const { data } = await supabase
        .from('checkins')
        .select('*')
        .eq('user_id', partnerId)
        .eq('couple_id', couple.id)
        .eq('check_date', today)
        .maybeSingle();
      partnerCheckin = data ?? null;
    }

    set({
      todayCheckin: myCheckin ?? null,
      partnerCheckin,
      checkInDone: !!myCheckin,
      todayHabit: getTodayHabit(),
    });
  },

  submitCheckIn: async (data) => {
    const { user, couple } = get();
    if (!user || !couple) return { error: 'Not authenticated' };
    const today = format(new Date(), 'yyyy-MM-dd');

    // upsert: insert or update on unique(couple_id, user_id, check_date)
    const { error } = await supabase.from('checkins').upsert(
      {
        couple_id: couple.id,
        user_id: user.id,
        check_date: today,
        connection_score: data.connection_score,
        stress_level: data.stress_level,
        share_text: data.share_text || null,
        appreciation_text: data.appreciation_text || null,
      },
      { onConflict: 'couple_id,user_id,check_date' }
    );

    if (error) return { error: error.message };

    // Also insert a standalone appreciation row if provided
    if (data.appreciation_text?.trim()) {
      await get().submitAppreciation(data.appreciation_text.trim());
    }

    await get().fetchDailyContent();
    return { error: null };
  },

  submitAppreciation: async (message) => {
    const { user, couple, partner } = get();
    if (!user || !couple || !partner) return { error: 'No partner connected yet' };
    const today = format(new Date(), 'yyyy-MM-dd');

    const { error } = await supabase.from('appreciations').insert({
      couple_id: couple.id,
      from_user: user.id,
      to_user: partner.id,
      message,
      appreciation_date: today,
    });

    if (error) return { error: error.message };
    return { error: null };
  },

  completeHabit: async (habitKey, pillar) => {
    const { user, couple } = get();
    if (!user || !couple) return { error: 'Not authenticated' };
    const today = format(new Date(), 'yyyy-MM-dd');

    const { error } = await supabase.from('habit_completions').insert({
      couple_id: couple.id,
      user_id: user.id,
      habit_key: habitKey,
      pillar,
      completion_date: today,
    });

    // Ignore duplicate error (habit already completed today)
    if (error && !error.message.includes('duplicate')) {
      return { error: error.message };
    }
    return { error: null };
  },

  createCouple: async ({ relationshipStage, livingTogether, longDistance, goals }) => {
    const { user } = get();
    if (!user) return { error: 'Not authenticated' };

    const { data: couple, error } = await supabase
      .from('couples')
      .insert({
        partner_a: user.id,
        relationship_stage: relationshipStage,
        living_together: livingTogether,
        long_distance: longDistance,
        goals,
      })
      .select()
      .single();

    if (error) return { error: error.message };

    const { error: profileError } = await supabase
      .from('profiles')
      .update({ couple_id: couple.id, onboarding_completed: true })
      .eq('id', user.id);

    if (profileError) return { error: profileError.message };

    set({ couple, streakCount: 0, healthScore: 0 });
    await get().fetchProfile();
    return { error: null };
  },

  createInvite: async () => {
    const { user, couple } = get();
    if (!user || !couple) return { error: 'No couple found' };

    // Check for an existing valid pending invite first
    const { data: existing } = await supabase
      .from('invites')
      .select('*')
      .eq('couple_id', couple.id)
      .eq('status', 'pending')
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (existing) {
      set({ invite: existing });
      return { error: null, code: existing.invite_code };
    }

    // Generate a new 8-char alphanumeric code
    const code = Array.from({ length: 8 }, () =>
      'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 32)]
    ).join('');

    const expiresAt = addDays(new Date(), 7).toISOString();

    const { data: invite, error } = await supabase
      .from('invites')
      .insert({
        couple_id: couple.id,
        invited_by: user.id,
        invite_code: code,
        status: 'pending',
        expires_at: expiresAt,
      })
      .select()
      .single();

    if (error) return { error: error.message };
    set({ invite });
    return { error: null, code };
  },

  acceptInvite: async (code) => {
    const { user } = get();
    if (!user) return { error: 'Not authenticated' };

    // Look up the invite
    const { data: invite, error: findError } = await supabase
      .from('invites')
      .select('*')
      .eq('invite_code', code.toUpperCase().trim())
      .eq('status', 'pending')
      .gt('expires_at', new Date().toISOString())
      .single();

    if (findError || !invite) return { error: 'Invite code not found or expired' };
    if (invite.invited_by === user.id) return { error: "That's your own invite code" };

    // Prevent someone already in a couple from joining another
    const { data: myProfile } = await supabase
      .from('profiles')
      .select('couple_id')
      .eq('id', user.id)
      .single();
    if (myProfile?.couple_id) return { error: 'You are already in a couple' };

    const coupleId = invite.couple_id;

    // Set partner_b on the couple
    const { error: coupleError } = await supabase
      .from('couples')
      .update({ partner_b: user.id })
      .eq('id', coupleId)
      .is('partner_b', null); // safety: only if slot is still open

    if (coupleError) return { error: coupleError.message };

    // Link the profile and mark onboarding done
    const { error: profileError } = await supabase
      .from('profiles')
      .update({ couple_id: coupleId, onboarding_completed: true })
      .eq('id', user.id);

    if (profileError) return { error: profileError.message };

    // Mark invite as accepted
    await supabase
      .from('invites')
      .update({ status: 'accepted', accepted_by: user.id })
      .eq('id', invite.id);

    await get().fetchProfile();
    return { error: null };
  },
}));

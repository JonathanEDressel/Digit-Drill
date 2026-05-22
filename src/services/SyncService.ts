/**
 * Phase 4: Supabase cloud sync service.
 * All Supabase API calls are centralised here — no other file imports supabase-js directly.
 * In Phase 1-3 this module is a no-op; all methods return immediately.
 */
export const SyncService = {
  /**
   * Sign in with email and password via Supabase Auth.
   * Returns the Supabase session object.
   */
  async signIn(email: string, password: string): Promise<unknown> {
    // TODO:
    // 1. Import { createClient } from '@supabase/supabase-js'
    // 2. Get the Supabase client singleton (created with project URL + anon key)
    // 3. Call supabase.auth.signInWithPassword({ email, password })
    // 4. Throw a sanitised error on failure (do not expose raw Supabase error to UI)
    throw new Error('Not implemented');
  },

  /**
   * Sign in with Apple (Supabase OAuth).
   * Uses expo-auth-session to get an Apple ID token, then exchanges it with Supabase.
   */
  async signInWithApple(): Promise<unknown> {
    // TODO:
    // 1. Use expo-auth-session's useAuthRequest with Apple provider
    // 2. Exchange the returned id_token with supabase.auth.signInWithIdToken({ provider: 'apple', token })
    throw new Error('Not implemented');
  },

  /**
   * Register a new account with email and password.
   */
  async signUp(email: string, password: string, displayName: string): Promise<unknown> {
    // TODO:
    // 1. Call supabase.auth.signUp({ email, password, options: { data: { display_name: displayName }}})
    // 2. Return the session
    throw new Error('Not implemented');
  },

  /**
   * Sign out the current user and revoke their Supabase refresh token.
   */
  async signOut(): Promise<void> {
    // TODO: supabase.auth.signOut()
    throw new Error('Not implemented');
  },

  /**
   * Upload all unsynced sessions and answers from SQLite to Supabase Postgres.
   * Uses timestamp-based conflict resolution: remote wins if updated_at > local updated_at.
   */
  async syncSessions(userId: string): Promise<void> {
    // TODO:
    // 1. Fetch all sessions from SessionRepository that have no cloud_synced_at timestamp
    // 2. Batch upsert to Supabase sessions table via supabase.from('sessions').upsert(rows)
    // 3. Mark synced rows with cloud_synced_at timestamp in local SQLite
    throw new Error('Not implemented');
  },

  /**
   * Fetch the global weekly XP leaderboard.
   */
  async getLeaderboard(limit = 100): Promise<unknown[]> {
    // TODO:
    // 1. Call supabase.from('weekly_leaderboard').select('*').order('total_xp', { ascending: false }).limit(limit)
    // 2. Return the rows array
    throw new Error('Not implemented');
  },
};

import { create } from 'zustand';
import { User } from '../models/User';
import { UserController } from '../controllers/UserController';

interface UserState {
  user: User | null;
  isLoading: boolean;
  isOnboarded: boolean;
  error: string | null;

  /** Call once in the root layout useEffect. */
  initialize: () => Promise<void>;
  /** Called at the end of the onboarding flow to create the local user. */
  createUser: (displayName: string, birthYear: number) => Promise<void>;
  /** Update the user slice in store after any controller mutation. */
  refreshUser: (userId: string) => Promise<void>;
  /** Called every time the app comes to the foreground. */
  refreshStreak: () => Promise<void>;
  setPremium: (isPremium: boolean) => Promise<void>;
  updateDisplayName: (displayName: string) => Promise<void>;
  reset: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  isLoading: true,
  isOnboarded: false,
  error: null,

  initialize: async () => {
    set({ isLoading: true, error: null });
    try {
      const existing = await UserController.getExistingUser();
      if (existing) {
        // Refresh streak silently — if it throws (DB not ready) that's fine, skip it
        const refreshed = await UserController.refreshStreak(existing.user_id).catch(() => existing);
        set({ user: refreshed, isOnboarded: true, isLoading: false });
      } else {
        set({ user: null, isOnboarded: false, isLoading: false });
      }
    } catch (e) {
      set({ error: String(e), isLoading: false });
    }
  },

  createUser: async (displayName: string, birthYear: number) => {
    set({ isLoading: true, error: null });
    try {
      const user = await UserController.initializeUser(displayName, birthYear);
      set({ user, isOnboarded: true, isLoading: false });
    } catch (e) {
      set({ error: String(e), isLoading: false });
      throw e;
    }
  },

  refreshUser: async (userId: string) => {
    const { UserRepository } = await import('../db/repositories/UserRepository');
    const user = await UserRepository.findById(userId);
    if (user) set({ user });
  },

  refreshStreak: async () => {
    const { user } = get();
    if (!user) return;
    try {
      const updated = await UserController.refreshStreak(user.user_id);
      set({ user: updated });
    } catch {
      // Streak refresh is best-effort; do not crash the app
    }
  },

  setPremium: async (isPremium: boolean) => {
    const { user } = get();
    if (!user) return;
    await UserController.setPremium(user.user_id, isPremium);
    set({ user: { ...user, premium: isPremium ? 1 : 0 } });
  },

  updateDisplayName: async (displayName: string) => {
    const { user } = get();
    if (!user) return;
    await UserController.updateDisplayName(user.user_id, displayName);
    set({ user: { ...user, display_name: displayName } });
  },

  reset: () => set({ user: null, isOnboarded: false, isLoading: false, error: null }),
}));

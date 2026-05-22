import { create } from 'zustand';
import { Settings } from '../models/Settings';
import { SettingsController } from '../controllers/SettingsController';

interface SettingsState {
  settings: Settings | null;
  isLoaded: boolean;

  load: (userId: string) => Promise<void>;
  update: (userId: string, patch: Partial<Omit<Settings, 'settings_id' | 'user_id'>>) => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  settings: null,
  isLoaded: false,

  load: async (userId) => {
    const settings = await SettingsController.getSettings(userId);
    set({ settings, isLoaded: true });
  },

  update: async (userId, patch) => {
    await SettingsController.updateSettings(userId, patch);
    set((state) =>
      state.settings
        ? { settings: { ...state.settings, ...patch } }
        : state,
    );
  },
}));

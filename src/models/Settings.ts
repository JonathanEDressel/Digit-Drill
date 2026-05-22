import { Difficulty } from '../constants/operations';

export interface Settings {
  settings_id: string;
  user_id: string;
  notifications_on: 0 | 1;
  push_token: string | null;     // AES-256 encrypted before storage
  sound_on: 0 | 1;
  haptics_on: 0 | 1;
  theme: string;                 // Theme slug, e.g. "default" | "ocean" | "neon"
  default_difficulty: Difficulty;
  show_explanations: 0 | 1;
  gdpr_consent: 0 | 1;
  updated_at: string;            // ISO8601
}

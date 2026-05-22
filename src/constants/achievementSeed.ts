import { OperationType } from './operations';

export interface AchievementDefinition {
  achievement_id: string;   // Stable UUID – same across all devices; seeded on first launch
  slug: string;
  title: string;
  description: string;
  icon_name: string;        // Ionicons name
  xp_reward: number;
  is_premium: boolean;
}

export const ACHIEVEMENT_SEED: AchievementDefinition[] = [
  // ── Streak milestones ─────────────────────────────────────────────────────────
  { achievement_id: 'ach-streak-3',    slug: 'streak_3_days',    title: 'On A Roll',         description: 'Complete a 3-day streak.',             icon_name: 'flame',           xp_reward: 50,   is_premium: false },
  { achievement_id: 'ach-streak-7',    slug: 'streak_7_days',    title: 'Week Warrior',       description: 'Complete a 7-day streak.',             icon_name: 'flame',           xp_reward: 150,  is_premium: false },
  { achievement_id: 'ach-streak-30',   slug: 'streak_30_days',   title: 'Monthly Master',     description: 'Complete a 30-day streak.',            icon_name: 'flame',           xp_reward: 500,  is_premium: false },
  { achievement_id: 'ach-streak-100',  slug: 'streak_100_days',  title: 'Centurion',          description: 'Complete a 100-day streak.',           icon_name: 'trophy',          xp_reward: 2000, is_premium: false },

  // ── Session streaks (consecutive correct answers in one session) ──────────────
  { achievement_id: 'ach-sess-10',     slug: 'session_streak_10',  title: 'Hot Streak',       description: '10 correct answers in a row.',         icon_name: 'flash',           xp_reward: 30,   is_premium: false },
  { achievement_id: 'ach-sess-25',     slug: 'session_streak_25',  title: 'On Fire',          description: '25 correct answers in a row.',         icon_name: 'flash',           xp_reward: 75,   is_premium: false },
  { achievement_id: 'ach-sess-50',     slug: 'session_streak_50',  title: 'Unstoppable',      description: '50 correct answers in a row.',         icon_name: 'flash',           xp_reward: 200,  is_premium: false },
  { achievement_id: 'ach-sess-100',    slug: 'session_streak_100', title: 'Perfect Century',  description: '100 correct answers in a row.',        icon_name: 'trophy',          xp_reward: 500,  is_premium: false },

  // ── Speed achievements ────────────────────────────────────────────────────────
  { achievement_id: 'ach-speed-1s',    slug: 'speed_under_1s',   title: 'Lightning',          description: 'Answer a question in under 1 second.', icon_name: 'thunderstorm',    xp_reward: 100,  is_premium: false },
  { achievement_id: 'ach-speed-avg2s', slug: 'avg_under_2s',     title: 'Speed Demon',        description: 'Average under 2 s over a 20-question session.', icon_name: 'speedometer', xp_reward: 200, is_premium: false },

  // ── Accuracy achievements ─────────────────────────────────────────────────────
  { achievement_id: 'ach-acc-perfect', slug: 'perfect_session',  title: 'Perfectionist',      description: '100% accuracy in a timed session.',   icon_name: 'checkmark-circle',xp_reward: 150,  is_premium: false },
  { achievement_id: 'ach-acc-5perf',   slug: 'five_perfect',     title: 'Flawless Five',      description: '5 perfect sessions total.',            icon_name: 'ribbon',          xp_reward: 300,  is_premium: false },

  // ── Volume achievements ────────────────────────────────────────────────────────
  { achievement_id: 'ach-vol-100',     slug: 'answers_100',      title: 'Century Club',       description: 'Answer 100 questions total.',          icon_name: 'star',            xp_reward: 50,   is_premium: false },
  { achievement_id: 'ach-vol-1000',    slug: 'answers_1000',     title: 'Grand Scholar',      description: 'Answer 1,000 questions total.',        icon_name: 'star',            xp_reward: 200,  is_premium: false },
  { achievement_id: 'ach-vol-10000',   slug: 'answers_10000',    title: 'Math Legend',        description: 'Answer 10,000 questions total.',       icon_name: 'trophy',          xp_reward: 1000, is_premium: false },

  // ── Level milestones ──────────────────────────────────────────────────────────
  { achievement_id: 'ach-level-5',     slug: 'reach_level_5',    title: 'Rising Star',        description: 'Reach Level 5.',                      icon_name: 'trending-up',     xp_reward: 0,    is_premium: false },
  { achievement_id: 'ach-level-10',    slug: 'reach_level_10',   title: 'Double Digits',      description: 'Reach Level 10.',                     icon_name: 'trending-up',     xp_reward: 0,    is_premium: false },
  { achievement_id: 'ach-level-25',    slug: 'reach_level_25',   title: 'Veteran Driller',    description: 'Reach Level 25.',                     icon_name: 'medal',           xp_reward: 0,    is_premium: false },
  { achievement_id: 'ach-level-50',    slug: 'reach_level_50',   title: 'DigitDrill Elite',   description: 'Reach the maximum level.',             icon_name: 'trophy',          xp_reward: 0,    is_premium: false },

  // ── Daily challenge achievements ──────────────────────────────────────────────
  { achievement_id: 'ach-dc-first',    slug: 'first_challenge',  title: 'Challenger',         description: 'Complete your first daily challenge.', icon_name: 'calendar',        xp_reward: 50,   is_premium: false },
  { achievement_id: 'ach-dc-7',        slug: 'challenges_7',     title: 'Week of Challenges', description: 'Complete 7 daily challenges.',         icon_name: 'calendar',        xp_reward: 200,  is_premium: false },
  { achievement_id: 'ach-dc-30',       slug: 'challenges_30',    title: 'Daily Devotee',      description: 'Complete 30 daily challenges.',        icon_name: 'calendar',        xp_reward: 750,  is_premium: false },

  // ── Operation-specific (premium) ──────────────────────────────────────────────
  { achievement_id: 'ach-op-sq50',     slug: 'squares_50',       title: 'Squared Away',       description: 'Answer 50 squares questions correctly.', icon_name: 'grid',           xp_reward: 100,  is_premium: true },
  { achievement_id: 'ach-op-mult100',  slug: 'mult_100',         title: 'Times Table Titan',  description: 'Answer 100 multiplication questions.',   icon_name: 'grid',           xp_reward: 100,  is_premium: false },
  { achievement_id: 'ach-op-pemdas25', slug: 'pemdas_25',        title: 'Order Expert',       description: 'Answer 25 PEMDAS questions correctly.',  icon_name: 'list',           xp_reward: 150,  is_premium: true },
  { achievement_id: 'ach-op-allops',   slug: 'all_operations',   title: 'Polymath',           description: 'Complete a session of each operation type.', icon_name: 'infinite',    xp_reward: 500,  is_premium: true },

  // ── Social / misc ─────────────────────────────────────────────────────────────
  { achievement_id: 'ach-misc-first',  slug: 'first_session',    title: 'First Steps',        description: 'Complete your first drill session.',   icon_name: 'footsteps',       xp_reward: 20,   is_premium: false },
  { achievement_id: 'ach-misc-early',  slug: 'early_adopter',    title: 'Early Adopter',      description: 'Create your account in the first month.', icon_name: 'heart',         xp_reward: 100,  is_premium: false },
  { achievement_id: 'ach-misc-night',  slug: 'night_owl',        title: 'Night Owl',          description: 'Complete a session between midnight and 5 AM.', icon_name: 'moon',     xp_reward: 50,   is_premium: false },
  { achievement_id: 'ach-misc-premium',slug: 'went_premium',     title: 'Premium Scholar',    description: 'Upgrade to DigitDrill Premium.',       icon_name: 'star',            xp_reward: 200,  is_premium: true },
  { achievement_id: 'ach-misc-share',  slug: 'share_result',     title: 'Brag a Bit',         description: 'Share a session result.',              icon_name: 'share-social',    xp_reward: 25,   is_premium: false },
];

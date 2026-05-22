import { SQLiteDatabase } from 'expo-sqlite';

/** SQL statements for the initial schema — all 10 tables. */
export async function v001_initialSchema(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS users (
      user_id          TEXT    NOT NULL PRIMARY KEY,
      email            TEXT,
      display_name     TEXT,
      level            INTEGER NOT NULL DEFAULT 1,
      total_xp         INTEGER NOT NULL DEFAULT 0,
      current_streak   INTEGER NOT NULL DEFAULT 0,
      longest_streak   INTEGER NOT NULL DEFAULT 0,
      last_active_date TEXT,
      premium          INTEGER NOT NULL DEFAULT 0,
      created_at       TEXT    NOT NULL,
      updated_at       TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      session_id       TEXT    NOT NULL PRIMARY KEY,
      user_id          TEXT    NOT NULL REFERENCES users(user_id),
      operations       TEXT    NOT NULL,
      difficulty       TEXT    NOT NULL,
      timed            INTEGER NOT NULL,
      time_limit_secs  INTEGER,
      total_questions  INTEGER NOT NULL,
      correct          INTEGER NOT NULL,
      incorrect        INTEGER NOT NULL,
      accuracy_pct     REAL    NOT NULL,
      avg_response_ms  INTEGER NOT NULL,
      xp_earned        INTEGER NOT NULL DEFAULT 0,
      completed_at     TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS answers (
      answer_id        TEXT    NOT NULL PRIMARY KEY,
      session_id       TEXT    NOT NULL REFERENCES sessions(session_id) ON DELETE CASCADE,
      question_text    TEXT    NOT NULL,
      correct_answer   TEXT    NOT NULL,
      user_answer      TEXT,
      is_correct       INTEGER NOT NULL,
      response_ms      INTEGER,
      operation_type   TEXT    NOT NULL,
      difficulty       TEXT    NOT NULL,
      question_index   INTEGER NOT NULL,
      answered_at      TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS operation_stats (
      stat_id          TEXT    NOT NULL PRIMARY KEY,
      user_id          TEXT    NOT NULL REFERENCES users(user_id),
      operation_type   TEXT    NOT NULL,
      total_attempted  INTEGER NOT NULL DEFAULT 0,
      total_correct    INTEGER NOT NULL DEFAULT 0,
      accuracy_pct     REAL    NOT NULL DEFAULT 0,
      avg_response_ms  INTEGER NOT NULL DEFAULT 0,
      best_response_ms INTEGER,
      sessions_count   INTEGER NOT NULL DEFAULT 0,
      last_practiced_at TEXT,
      UNIQUE(user_id, operation_type)
    );

    CREATE TABLE IF NOT EXISTS xp_ledger (
      ledger_id  TEXT NOT NULL PRIMARY KEY,
      user_id    TEXT NOT NULL REFERENCES users(user_id),
      session_id TEXT REFERENCES sessions(session_id),
      xp_amount  INTEGER NOT NULL,
      reason     TEXT    NOT NULL,
      earned_at  TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS achievements (
      achievement_id TEXT NOT NULL PRIMARY KEY,
      slug           TEXT NOT NULL UNIQUE,
      title          TEXT NOT NULL,
      description    TEXT NOT NULL,
      icon_name      TEXT NOT NULL,
      xp_reward      INTEGER NOT NULL DEFAULT 0,
      is_premium     INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS user_achievements (
      ua_id          TEXT    NOT NULL PRIMARY KEY,
      user_id        TEXT    NOT NULL REFERENCES users(user_id),
      achievement_id TEXT    NOT NULL REFERENCES achievements(achievement_id),
      unlocked_at    TEXT    NOT NULL,
      notified       INTEGER NOT NULL DEFAULT 0,
      UNIQUE(user_id, achievement_id)
    );

    CREATE TABLE IF NOT EXISTS daily_challenges (
      challenge_id    TEXT    NOT NULL PRIMARY KEY,
      challenge_date  TEXT    NOT NULL UNIQUE,
      seed            INTEGER NOT NULL,
      operations      TEXT    NOT NULL,
      difficulty      TEXT    NOT NULL,
      question_count  INTEGER NOT NULL,
      xp_reward       INTEGER NOT NULL,
      created_at      TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS challenge_results (
      result_id     TEXT    NOT NULL PRIMARY KEY,
      user_id       TEXT    NOT NULL REFERENCES users(user_id),
      challenge_id  TEXT    NOT NULL REFERENCES daily_challenges(challenge_id),
      session_id    TEXT    REFERENCES sessions(session_id),
      completed     INTEGER NOT NULL DEFAULT 0,
      score         INTEGER NOT NULL DEFAULT 0,
      xp_awarded    INTEGER NOT NULL DEFAULT 0,
      completed_at  TEXT,
      UNIQUE(user_id, challenge_id)
    );

    CREATE TABLE IF NOT EXISTS settings (
      settings_id       TEXT    NOT NULL PRIMARY KEY,
      user_id           TEXT    NOT NULL UNIQUE REFERENCES users(user_id),
      notifications_on  INTEGER NOT NULL DEFAULT 1,
      push_token        TEXT,
      sound_on          INTEGER NOT NULL DEFAULT 1,
      haptics_on        INTEGER NOT NULL DEFAULT 1,
      theme             TEXT    NOT NULL DEFAULT 'default',
      default_difficulty TEXT   NOT NULL DEFAULT 'EASY',
      show_explanations INTEGER NOT NULL DEFAULT 1,
      gdpr_consent      INTEGER NOT NULL DEFAULT 0,
      updated_at        TEXT    NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_user   ON sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_answers_session ON answers(session_id);
    CREATE INDEX IF NOT EXISTS idx_xp_user         ON xp_ledger(user_id);
    CREATE INDEX IF NOT EXISTS idx_ua_user         ON user_achievements(user_id);
  `);
}

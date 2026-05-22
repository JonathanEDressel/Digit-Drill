import { SQLiteDatabase } from 'expo-sqlite';
import { v001_initialSchema } from './v001_initial_schema';

type Migration = {
  version: number;
  run: (db: SQLiteDatabase) => Promise<void>;
};

const MIGRATIONS: Migration[] = [
  { version: 1, run: v001_initialSchema },
  // Add future migrations here: { version: 2, run: v002_addSomeColumn }
];

/**
 * Reads the current user_version PRAGMA, then applies all pending migrations
 * in order, updating user_version after each one succeeds.
 */
export async function runMigrations(db: SQLiteDatabase): Promise<void> {
  // Read current schema version
  const result = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version;',
  );
  let currentVersion = result?.user_version ?? 0;

  for (const migration of MIGRATIONS) {
    if (migration.version > currentVersion) {
      await migration.run(db);
      // Bump the version — PRAGMA doesn't accept parameterized values
      await db.execAsync(`PRAGMA user_version = ${migration.version};`);
      currentVersion = migration.version;
    }
  }
}

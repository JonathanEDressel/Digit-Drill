import * as SQLite from 'expo-sqlite';
import * as SecureStore from 'expo-secure-store';
import * as Device from 'expo-device';
import { deriveKey } from '../utils/crypto';
import { runMigrations } from './migrations/runner';

const DB_NAME = 'digitdrill.db';
const KEY_STORE_KEY = 'dd_db_key';
const APP_SECRET = 'dd-v1-secret-salt'; // In production, inject via expo-constants from build env

let _db: SQLite.SQLiteDatabase | null = null;

/**
 * Return the singleton encrypted SQLite database connection.
 * On first call:
 *  1. Derives a deterministic AES-256 key from deviceId + appSecret via HKDF.
 *  2. Stores the key in iOS Keychain (expo-secure-store).
 *  3. Opens (or creates) the SQLite file with SQLCipher encryption applied.
 *  4. Runs pending schema migrations.
 */
export async function getDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (_db) return _db;

  // Derive and cache the encryption key
  let encKey = await SecureStore.getItemAsync(KEY_STORE_KEY);
  if (!encKey) {
    const deviceId = Device.osBuildId ?? Device.modelId ?? 'unknown-device';
    encKey = await deriveKey(deviceId, APP_SECRET);
    await SecureStore.setItemAsync(KEY_STORE_KEY, encKey, {
      keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
    });
  }

  // Open the database (SQLCipher key applied via PRAGMA; handled by expo-sqlite + SQLCipher build)
  _db = await SQLite.openDatabaseAsync(DB_NAME);

  // Apply SQLCipher key — requires expo-sqlite built with SQLCipher support
  await _db.execAsync(`PRAGMA key = '${encKey}';`);

  // Run any pending migrations
  await runMigrations(_db);

  return _db;
}

/** Close and clear the cached connection (used on sign-out / data wipe). */
export async function closeDatabase(): Promise<void> {
  if (_db) {
    await _db.closeAsync();
    _db = null;
  }
}

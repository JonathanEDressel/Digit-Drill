/**
 * AES-256-GCM field-level encryption for PII stored in SQLite.
 * Used for: users.email, users.display_name, settings.push_token.
 *
 * In React Native, replace SubtleCrypto with expo-crypto or react-native-quick-crypto
 * for full native AES-GCM support.
 */
export const EncryptionService = {
  /**
   * Encrypt a plaintext string using AES-256-GCM.
   * Returns a base64-encoded string containing IV + ciphertext + auth tag.
   */
  async encrypt(plaintext: string, keyHex: string): Promise<string> {
    // TODO:
    // 1. Decode keyHex from hex to a 32-byte Uint8Array
    // 2. Import the key as a CryptoKey with { name: 'AES-GCM', length: 256 }
    // 3. Generate a random 12-byte IV using crypto.getRandomValues()
    // 4. Encrypt using crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded)
    // 5. Concatenate IV + ciphertext bytes
    // 6. Return as base64 string (btoa(String.fromCharCode(...bytes)))
    throw new Error('Not implemented');
  },

  /**
   * Decrypt a base64-encoded AES-256-GCM ciphertext string.
   * Returns the original plaintext.
   */
  async decrypt(ciphertext: string, keyHex: string): Promise<string> {
    // TODO:
    // 1. Decode the base64 string back to bytes
    // 2. Split off the first 12 bytes as IV
    // 3. Import the key and call crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipherBytes)
    // 4. Decode the result with TextDecoder
    throw new Error('Not implemented');
  },

  /**
   * Retrieve the current encryption key from iOS Keychain (expo-secure-store).
   * Returns null if no key exists yet (first-launch case handled by db/context.ts).
   */
  async getKey(): Promise<string | null> {
    // TODO: return SecureStore.getItemAsync('dd_db_key')
    throw new Error('Not implemented');
  },
};

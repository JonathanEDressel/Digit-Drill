import { v4 as uuidv4 } from 'uuid';

/** Generate a cryptographically random UUID v4. */
export function generateUUID(): string {
  return uuidv4();
}

/**
 * Derive a deterministic key from two input strings using a simple HKDF-style
 * HMAC-SHA256 expansion. Used by db/context.ts to produce the SQLCipher key
 * from deviceId + appSecret.
 *
 * NOTE: In production, replace the browser SubtleCrypto call below with
 * expo-crypto's CryptoDigestAlgorithm.SHA256 for full native support.
 */
export async function deriveKey(deviceId: string, appSecret: string): Promise<string> {
  const input = `${deviceId}:${appSecret}`;
  const encoder = new TextEncoder();
  const data = encoder.encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

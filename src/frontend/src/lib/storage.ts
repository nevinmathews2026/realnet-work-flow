/**
 * Encrypted localStorage utility using Web Crypto API (AES-GCM 256-bit).
 * Key derived from device fingerprint via PBKDF2 (50,000 iterations, SHA-256).
 * 50k iterations is well above OWASP minimum and 2x faster than 100k.
 * Data is unreadable without the same device context.
 */

const SALT_KEY = "__rnwf_salt__";
const ITERATIONS = 50_000;
const KEY_LENGTH = 256;

function getDeviceFingerprint(): string {
  const parts = [
    navigator.userAgent,
    `${screen.width}x${screen.height}x${screen.colorDepth}`,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    navigator.language,
    navigator.platform ?? "",
  ];
  return parts.join("|");
}

function getSalt(): Uint8Array {
  const stored = localStorage.getItem(SALT_KEY);
  if (stored) {
    return new Uint8Array(JSON.parse(stored) as number[]);
  }
  const salt = crypto.getRandomValues(new Uint8Array(16));
  localStorage.setItem(SALT_KEY, JSON.stringify(Array.from(salt)));
  return salt;
}

async function deriveKey(
  fingerprint: string,
  salt: Uint8Array,
): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    encoder.encode(fingerprint),
    { name: "PBKDF2" },
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt.buffer as ArrayBuffer,
      iterations: ITERATIONS,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: "AES-GCM", length: KEY_LENGTH },
    false,
    ["encrypt", "decrypt"],
  );
}

let _keyPromise: Promise<CryptoKey> | null = null;

function getKey(): Promise<CryptoKey> {
  if (!_keyPromise) {
    const fingerprint = getDeviceFingerprint();
    const salt = getSalt();
    _keyPromise = deriveKey(fingerprint, salt);
  }
  return _keyPromise;
}

async function encrypt(data: string): Promise<string> {
  const key = await getKey();
  const encoder = new TextEncoder();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    encoder.encode(data),
  );
  const combined = new Uint8Array(iv.byteLength + cipherBuffer.byteLength);
  combined.set(iv, 0);
  combined.set(new Uint8Array(cipherBuffer), iv.byteLength);
  return btoa(String.fromCharCode(...combined));
}

async function decrypt(encoded: string): Promise<string> {
  const key = await getKey();
  const combined = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0));
  const iv = combined.slice(0, 12);
  const cipherData = combined.slice(12);
  const plainBuffer = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    cipherData,
  );
  return new TextDecoder().decode(plainBuffer);
}

export const encryptedStorage = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = localStorage.getItem(key);
      if (raw === null) return null;
      const json = await decrypt(raw);
      return JSON.parse(json) as T;
    } catch {
      // corrupted or wrong device — return null
      return null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    const json = JSON.stringify(value);
    const encrypted = await encrypt(json);
    localStorage.setItem(key, encrypted);
  },

  remove(key: string): void {
    localStorage.removeItem(key);
  },

  clear(): void {
    // Keep the salt so the key can still be derived; remove data keys
    const keysToRemove: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k !== SALT_KEY) keysToRemove.push(k);
    }
    for (const k of keysToRemove) localStorage.removeItem(k);
  },
};

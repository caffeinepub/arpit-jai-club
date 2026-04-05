import type { AJCKey } from "../types/keys";
import { LS_KEYS } from "../types/keys";

export function getAllKeys(): AJCKey[] {
  try {
    const raw = localStorage.getItem(LS_KEYS.AJC_KEYS);
    if (!raw) return [];
    return JSON.parse(raw) as AJCKey[];
  } catch {
    return [];
  }
}

export function saveKeys(keys: AJCKey[]): void {
  localStorage.setItem(LS_KEYS.AJC_KEYS, JSON.stringify(keys));
}

export function generateRandomKey(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "AJC-";
  for (let i = 0; i < 14; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function createKey(
  duration: AJCKey["duration"],
  durationLabel: string,
  durationMs: number,
): AJCKey {
  const now = Date.now();
  return {
    key: generateRandomKey(),
    duration,
    durationLabel,
    durationMs,
    createdAt: now,
    expiresAt: now + durationMs,
    isRevoked: false,
  };
}

export function validateKey(keyStr: string): {
  valid: boolean;
  key?: AJCKey;
  reason?: string;
} {
  const keys = getAllKeys();
  const found = keys.find((k) => k.key === keyStr);
  if (!found) return { valid: false, reason: "Key not found" };
  if (found.isRevoked) return { valid: false, reason: "Key has been revoked" };
  if (Date.now() > found.expiresAt)
    return { valid: false, reason: "Key has expired" };
  return { valid: true, key: found };
}

export function revokeKey(keyStr: string): void {
  const keys = getAllKeys();
  const updated = keys.map((k) =>
    k.key === keyStr ? { ...k, isRevoked: true } : k,
  );
  saveKeys(updated);
}

export function getActiveKey(): AJCKey | null {
  try {
    const raw = localStorage.getItem(LS_KEYS.ACTIVE_KEY);
    if (!raw) return null;
    const keyStr = JSON.parse(raw) as string;
    const result = validateKey(keyStr);
    if (!result.valid) {
      localStorage.removeItem(LS_KEYS.ACTIVE_KEY);
      return null;
    }
    return result.key!;
  } catch {
    return null;
  }
}

export function setActiveKey(keyStr: string): void {
  localStorage.setItem(LS_KEYS.ACTIVE_KEY, JSON.stringify(keyStr));
}

export function clearActiveKey(): void {
  localStorage.removeItem(LS_KEYS.ACTIVE_KEY);
}

export function getKeyStatus(key: AJCKey): "active" | "expired" | "revoked" {
  if (key.isRevoked) return "revoked";
  if (Date.now() > key.expiresAt) return "expired";
  return "active";
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatExpiry(expiresAt: number): string {
  const diff = expiresAt - Date.now();
  if (diff <= 0) return "Expired";
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  if (days > 0) return `${days}d ${hours}h remaining`;
  const mins = Math.floor((diff % 3600000) / 60000);
  return `${hours}h ${mins}m remaining`;
}

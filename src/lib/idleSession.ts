// src/lib/idleSession.ts
export const IDLE_TIMEOUT_MS = 15 * 60 * 1000; // 15 menit
export const LAST_ACTIVITY_KEY = "bmp_last_activity_at";
export const IDLE_LOGOUT_REASON_KEY = "bmp_idle_logout_reason";

// Sesuaikan dengan key token/user yang dipakai di src/lib/api.ts Anda
const AUTH_STORAGE_KEYS = [
  "token",
  "auth_token",
  "access_token",
  "user",
  "auth_user",
];

export function getStoredToken(): string | null {
  return (
    localStorage.getItem("token") ||
    localStorage.getItem("auth_token") ||
    localStorage.getItem("access_token")
  );
}

export function touchLastActivity(now = Date.now()): void {
  localStorage.setItem(LAST_ACTIVITY_KEY, String(now));
}

export function isIdleExpired(now = Date.now()): boolean {
  const token = getStoredToken();
  if (!token) return false;

  const raw = localStorage.getItem(LAST_ACTIVITY_KEY);
  if (!raw) return false;

  const last = Number(raw);
  if (!Number.isFinite(last) || last <= 0) return false;

  return now - last >= IDLE_TIMEOUT_MS;
}

export function clearAuthStorageSync(): string | null {
  const previousToken = getStoredToken();
  for (const k of AUTH_STORAGE_KEYS) {
    localStorage.removeItem(k);
  }
  localStorage.removeItem(LAST_ACTIVITY_KEY);
  return previousToken;
}

export function markIdleLogoutNotice(): void {
  sessionStorage.setItem(IDLE_LOGOUT_REASON_KEY, "idle_15m");
}

export function consumeIdleLogoutNotice(): boolean {
  const flag = sessionStorage.getItem(IDLE_LOGOUT_REASON_KEY);
  if (flag) {
    sessionStorage.removeItem(IDLE_LOGOUT_REASON_KEY);
    return true;
  }
  return false;
}
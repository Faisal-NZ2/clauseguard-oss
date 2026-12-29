export type KeyStorageMode = "local" | "session";

const STORAGE_KEY = "clauseguard_gemini_api_key";
const MODEL_STORAGE_KEY = "clauseguard_gemini_model";

export function getStoredApiKey(): { key: string; mode: KeyStorageMode } | null {
  if (typeof window === "undefined") return null;

  const sessionVal = window.sessionStorage.getItem(STORAGE_KEY);
  if (sessionVal) return { key: sessionVal, mode: "session" };

  const localVal = window.localStorage.getItem(STORAGE_KEY);
  if (localVal) return { key: localVal, mode: "local" };

  return null;
}

export function saveApiKey(key: string, mode: KeyStorageMode): void {
  if (typeof window === "undefined") return;
  const trimmed = key.trim();
  clearApiKey();
  if (!trimmed) return;

  if (mode === "session") {
    window.sessionStorage.setItem(STORAGE_KEY, trimmed);
  } else {
    window.localStorage.setItem(STORAGE_KEY, trimmed);
  }
}

export function clearApiKey(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.sessionStorage.removeItem(STORAGE_KEY);
}

export function getStoredModelId(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(MODEL_STORAGE_KEY);
}

export function saveModelId(modelId: string): void {
  if (typeof window === "undefined") return;
  const trimmed = modelId.trim();
  if (!trimmed) {
    window.localStorage.removeItem(MODEL_STORAGE_KEY);
  } else {
    window.localStorage.setItem(MODEL_STORAGE_KEY, trimmed);
  }
}

import { useState, useEffect, useCallback } from "react";

const PREFIX = "kestrel:";

export function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* storage unavailable — app still works in-memory for this session */
  }
}

/**
 * Drop-in useState that persists to localStorage under the "kestrel:" namespace.
 * Used for dark mode, personalization, and every "submission" list in the app
 * (club joins, event registrations, contact messages) so the app survives a refresh.
 */
export function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => readStorage(key, fallback));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const reset = useCallback(() => setValue(fallback), [fallback]);

  return [value, setValue, reset];
}

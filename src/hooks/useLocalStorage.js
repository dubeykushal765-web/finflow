// src/hooks/useLocalStorage.js
import { useState, useEffect } from "react";

/**
 * Drop-in replacement for useState that persists the value in localStorage.
 * On first mount it attempts to read an existing value; if none exists it
 * falls back to `initialValue`.
 */
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Storage quota exceeded or private-browsing restriction — fail silently.
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}

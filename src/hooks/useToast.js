// src/hooks/useToast.js
import { useState, useCallback, useRef } from "react";

/**
 * Lightweight toast system.
 * Returns { toasts, showToast } — render <ToastContainer toasts={toasts} /> anywhere.
 */
export function useToast() {
  const [toasts, setToasts] = useState([]);
  const counter = useRef(0);

  const showToast = useCallback((message, type = "success") => {
    const id = ++counter.current;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return { toasts, showToast };
}

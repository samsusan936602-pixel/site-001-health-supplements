"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface Toast { id: string; message: string; type: "success" | "error" | "info"; }
interface ToastContextValue { showToast: (message: string, type?: Toast["type"]) => void; }
const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const showToast = useCallback((message: string, type: Toast["type"] = "success") => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
  }, []);
  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed top-28 right-3 z-[100] flex max-w-[calc(100vw-1.5rem)] flex-col gap-2 sm:right-5 sm:max-w-sm">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div key={toast.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}
              className={`flex items-center gap-3 border border-ink bg-white px-4 py-3 ${toast.type === "success" ? "border-l-4 border-l-[var(--color-success)]" : toast.type === "error" ? "border-l-4 border-l-danger" : "border-l-4 border-l-cobalt"}`}>
              <span className="text-sm text-ink">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

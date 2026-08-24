"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const dismissed = localStorage.getItem("browser-storage-notice") || localStorage.getItem("cookie-consent");
    if (dismissed) return;
    const timeout = window.setTimeout(() => setShow(true), 900);
    return () => window.clearTimeout(timeout);
  }, []);
  const handleDismiss = () => {
    localStorage.setItem("browser-storage-notice", "dismissed");
    setShow(false);
  };
  return (
    <AnimatePresence>
      {show && (
        <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}
          className="fixed right-3 bottom-3 left-3 z-[80] border border-ink bg-white p-4 sm:right-5 sm:left-auto sm:max-w-xl">
          <div className="flex flex-col gap-4">
            <p className="text-xs leading-5 text-[var(--muted)]">
              Espina Trade uses local browser storage to remember this notice. Advertising and analytics cookies are not enabled.{" "}
              <Link href="/privacy#browser-storage" className="font-bold text-cobalt underline underline-offset-2">Read the privacy policy</Link>
            </p>
            <button
              type="button"
              onClick={handleDismiss}
              className="btn-brand min-h-10 border border-cobalt bg-cobalt px-4 text-[11px] text-white hover:border-ink hover:bg-ink"
            >
              Got it
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

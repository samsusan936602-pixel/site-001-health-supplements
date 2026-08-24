'use client';

import * as React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  side?: 'right' | 'left' | 'top' | 'bottom';
  className?: string;
  children: React.ReactNode;
}

const sideVariants = {
  right: { x: '100%' },
  left: { x: '-100%' },
  top: { y: '-100%' },
  bottom: { y: '100%' },
};

export function Sheet({ open, onClose, side = 'right', className, children }: SheetProps) {
  const reduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 bg-black/40"
            onClick={onClose}
          />
          <motion.div
            initial={reduceMotion ? false : sideVariants[side]}
            animate={{ x: 0, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : sideVariants[side]}
            transition={reduceMotion ? { duration: 0 } : { type: 'spring', damping: 25, stiffness: 300 }}
            className={cn(
              'absolute flex flex-col border border-ink bg-white',
              side === 'right' && 'right-0 top-0 h-full w-full max-w-md',
              side === 'left' && 'left-0 top-0 h-full w-full max-w-md',
              side === 'top' && 'top-0 left-0 w-full',
              side === 'bottom' && 'bottom-0 left-0 w-full',
              className
            )}
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-10 grid size-10 place-items-center border border-ink bg-white hover:bg-citron"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

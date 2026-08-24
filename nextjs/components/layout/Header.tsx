"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart, cartCount } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";

const categoryLinks = [
  { label: "Vitamins", href: "/shop?cat=vitamins" },
  { label: "Fitness", href: "/shop?cat=fitness" },
  { label: "Digestive", href: "/shop?cat=digestive" },
  { label: "Joint", href: "/shop?cat=joint" },
  { label: "Heart", href: "/shop?cat=heart" },
  { label: "Greens", href: "/shop?cat=greens" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountEmail, setAccountEmail] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const items = useCart((state) => state.items);
  const count = cartCount(items);
  const setCart = useUI((state) => state.setCart);

  useEffect(() => {
    fetch("/api/auth/session", { cache: "no-store" })
      .then((response) => response.ok ? response.json() as Promise<{ email?: string }> : Promise.resolve({} as { email?: string }))
      .then((session) => setAccountEmail(session.email ?? null))
      .catch(() => undefined);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-ink bg-paper">
      <div className="border-b border-ink bg-ink text-white">
        <div className="site-shell flex min-h-8 items-center justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.14em]">
          <p>
            U.S. shipping only · secure checkout
          </p>
          <div className="hidden items-center gap-5 sm:flex">
            <Link className="hover:text-citron" href="/returns">Returns</Link>
            <Link className="hover:text-citron" href="/about#contact">Contact</Link>
          </div>
        </div>
      </div>

      <div className="site-shell flex h-[68px] items-center justify-between gap-5">
        <button
          type="button"
          className="grid size-11 place-items-center border border-ink xl:hidden"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>

        <Link
          href="/"
          className="font-display text-[2rem] leading-none tracking-[-0.04em] hover:text-cobalt sm:text-[2.35rem]"
          onClick={() => setMobileOpen(false)}
        >
          Espina Trade
        </Link>

        <nav className="hidden min-w-0 items-center gap-5 xl:flex" aria-label="Product categories">
          {categoryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.11em] hover:text-cobalt"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/shop"
            className="hidden h-11 items-center gap-2 border border-ink px-4 text-[11px] font-bold uppercase tracking-[0.1em] hover:bg-citron lg:flex"
          >
            <Search aria-hidden="true" size={16} />
            Browse
          </Link>
          <Link
            href="/about"
            className="hidden h-11 items-center px-3 text-[11px] font-bold uppercase tracking-[0.1em] hover:text-cobalt xl:flex"
          >
            About
          </Link>
          <Link
            href="/account"
            title={accountEmail ? `Signed in as ${accountEmail}` : undefined}
            className="hidden h-11 items-center px-3 text-[11px] font-bold uppercase tracking-[0.1em] hover:text-cobalt lg:flex"
          >
            {accountEmail ? "Account" : "Sign in"}
          </Link>
          <button
            type="button"
            className="relative flex h-11 items-center gap-2 border border-ink bg-cobalt px-3 text-white hover:bg-ink"
            aria-label={`Open cart with ${count} ${count === 1 ? "item" : "items"}`}
            onClick={() => setCart(true)}
          >
            <ShoppingBag aria-hidden="true" size={18} />
            <span className="min-w-4 text-center text-xs font-bold">{count}</span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {mobileOpen ? (
          <motion.div
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-ink bg-paper xl:hidden"
          >
            <nav className="site-shell grid py-3 sm:grid-cols-2" aria-label="Mobile navigation">
              <Link
                href="/shop"
                onClick={() => setMobileOpen(false)}
                className="border-b border-ink py-4 text-sm font-bold uppercase tracking-[0.1em] sm:col-span-2"
              >
                Browse all supplements
              </Link>
              {categoryLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-ink py-4 text-sm font-bold uppercase tracking-[0.1em] hover:text-cobalt sm:odd:border-r sm:odd:pr-4 sm:even:pl-4"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="py-4 text-sm font-bold uppercase tracking-[0.1em]"
              >
                About Espina Trade
              </Link>
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="border-t border-ink py-4 text-sm font-bold uppercase tracking-[0.1em]"
              >
                {accountEmail ? "My account" : "Sign in / Create account"}
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

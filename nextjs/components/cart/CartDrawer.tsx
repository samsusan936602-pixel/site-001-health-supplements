"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Link from "next/link";
import { ResilientImage as Image } from "@/components/ui/ResilientImage";
import { useCart, cartCount, cartTotal } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { formatUSD } from "@/lib/format";

export function CartDrawer() {
  const items = useCart((state) => state.items);
  const remove = useCart((state) => state.remove);
  const updateQty = useCart((state) => state.updateQty);
  const open = useUI((state) => state.cartOpen);
  const setCart = useUI((state) => state.setCart);
  const reduceMotion = useReducedMotion();
  const count = cartCount(items);
  const total = cartTotal(items);

  return (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close cart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCart(false)}
            className="fixed inset-0 z-[90] cursor-default bg-ink/70"
          />
          <motion.aside
            aria-label="Shopping cart"
            initial={reduceMotion ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-[91] flex w-full max-w-lg flex-col border-l border-ink bg-paper"
          >
            <div className="flex min-h-20 items-center justify-between border-b border-ink px-5 sm:px-7">
              <div>
                <p className="index-label text-cobalt">Bag summary</p>
                <h2 className="mt-1 font-display text-3xl leading-none">Your cart ({count})</h2>
              </div>
              <button
                type="button"
                onClick={() => setCart(false)}
                className="grid size-11 place-items-center border border-ink hover:bg-citron"
                aria-label="Close cart"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-7">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-start justify-center py-12">
                  <ShoppingBag aria-hidden="true" size={38} strokeWidth={1.4} />
                  <h3 className="mt-5 font-display text-4xl">Nothing here yet.</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-[var(--muted)]">
                    Browse the index and add a formula when you find the right fit.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCart(false)}
                    className="btn-brand mt-7 inline-flex min-h-12 items-center border border-cobalt bg-cobalt px-6 text-xs text-white hover:border-ink hover:bg-ink"
                  >
                    Browse supplements
                  </Link>
                </div>
              ) : (
                <div>
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.article
                        key={`${item.productId}-${item.variant}`}
                        initial={reduceMotion ? false : { opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        className="grid grid-cols-[88px_1fr] gap-4 border-b border-ink py-5"
                      >
                        <div className="relative h-[88px] border border-ink bg-white">
                          <Image
                            src={item.image || "/images/placeholder.svg"}
                            alt={item.title}
                            fill
                            sizes="88px"
                            className="object-contain p-2"
                          />
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/product/${item.productId}`}
                            onClick={() => setCart(false)}
                            className="line-clamp-2 text-sm font-bold leading-5 hover:text-cobalt"
                          >
                            {item.title}
                          </Link>
                          {item.variant ? (
                            <p className="mt-1 text-xs text-[var(--muted)]">{item.variant}</p>
                          ) : null}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex border border-ink bg-white">
                              <button
                                type="button"
                                onClick={() => updateQty(item.productId, item.variant, item.qty - 1)}
                                className="grid size-8 place-items-center hover:bg-citron"
                                aria-label={`Decrease quantity of ${item.title}`}
                              >
                                <Minus aria-hidden="true" size={13} />
                              </button>
                              <span className="grid min-w-8 place-items-center border-x border-ink text-xs font-bold">{item.qty}</span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.productId, item.variant, item.qty + 1)}
                                className="grid size-8 place-items-center hover:bg-citron"
                                aria-label={`Increase quantity of ${item.title}`}
                              >
                                <Plus aria-hidden="true" size={13} />
                              </button>
                            </div>
                            <span className="text-sm font-bold">{formatUSD(item.price * item.qty)}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(item.productId, item.variant)}
                            className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--muted)] hover:text-danger"
                          >
                            <Trash2 aria-hidden="true" size={12} />
                            Remove
                          </button>
                        </div>
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 ? (
              <div className="border-t border-ink bg-white p-5 sm:p-7">
                <div className="flex items-end justify-between gap-5">
                  <div>
                    <p className="index-label text-[var(--muted)]">Subtotal</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">Shipping and taxes are calculated at checkout.</p>
                  </div>
                  <strong className="font-display text-3xl font-normal">{formatUSD(total)}</strong>
                </div>
                <Link
                  href="/checkout"
                  onClick={() => setCart(false)}
                  className="btn-brand mt-5 flex min-h-12 w-full items-center justify-center border border-cobalt bg-cobalt px-6 text-xs text-white hover:border-ink hover:bg-ink"
                >
                  Continue to checkout
                </Link>
                <button
                  type="button"
                  onClick={() => setCart(false)}
                  className="mt-3 min-h-10 w-full text-[11px] font-bold uppercase tracking-[0.1em] hover:text-cobalt"
                >
                  Keep browsing
                </button>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}

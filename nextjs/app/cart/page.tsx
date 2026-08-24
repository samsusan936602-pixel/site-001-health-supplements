"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { ResilientImage as Image } from "@/components/ui/ResilientImage";
import { useCart, cartTotal } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";

export default function CartPage() {
  const items = useCart((state) => state.items);
  const remove = useCart((state) => state.remove);
  const updateQty = useCart((state) => state.updateQty);
  const total = cartTotal(items);

  return (
    <div className="site-shell py-12 sm:py-16">
      <div className="flex flex-col gap-3 border-b border-ink pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="index-label text-cobalt">Bag summary</p>
          <h1 className="mt-4 font-display text-6xl leading-none sm:text-8xl">Shopping cart</h1>
        </div>
        <p className="text-sm text-[var(--muted)]">{items.length} {items.length === 1 ? "line item" : "line items"}</p>
      </div>

      {items.length === 0 ? (
        <div className="flex min-h-[48dvh] flex-col items-start justify-center">
          <ShoppingBag aria-hidden="true" size={44} strokeWidth={1.3} />
          <h2 className="mt-6 font-display text-5xl">Your bag is empty.</h2>
          <p className="mt-3 max-w-sm text-sm leading-6 text-[var(--muted)]">
            Browse the index and add products when you find the right fit.
          </p>
          <Link
            href="/shop"
            className="btn-brand mt-7 inline-flex min-h-12 items-center gap-8 border border-cobalt bg-cobalt px-6 text-xs text-white hover:border-ink hover:bg-ink"
          >
            Browse supplements
            <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </div>
      ) : (
        <div className="grid gap-10 py-8 lg:grid-cols-[1fr_360px] lg:gap-16">
          <div>
            {items.map((item) => (
              <article key={`${item.productId}-${item.variant}`} className="grid grid-cols-[88px_1fr] gap-4 border-b border-ink py-5 sm:grid-cols-[120px_1fr_auto] sm:gap-6">
                <Link href={`/product/${item.productId}`} className="relative size-[88px] border border-ink bg-white sm:size-[120px]">
                  <Image
                    src={item.image || "/images/placeholder.svg"}
                    alt={item.title}
                    fill
                    sizes="(max-width: 639px) 88px, 120px"
                    className="object-contain p-2"
                  />
                </Link>
                <div className="min-w-0">
                  <Link href={`/product/${item.productId}`} className="line-clamp-2 text-sm font-bold leading-5 hover:text-cobalt sm:text-base">
                    {item.title}
                  </Link>
                  <p className="mt-1 text-xs text-[var(--muted)]">{item.variant}</p>
                  <div className="mt-5 flex w-fit border border-ink bg-white">
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.variant, item.qty - 1)}
                      className="grid size-9 place-items-center hover:bg-citron"
                      aria-label={`Decrease quantity of ${item.title}`}
                    >
                      <Minus aria-hidden="true" size={14} />
                    </button>
                    <span className="grid min-w-9 place-items-center border-x border-ink text-xs font-bold">{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.productId, item.variant, item.qty + 1)}
                      className="grid size-9 place-items-center hover:bg-citron"
                      aria-label={`Increase quantity of ${item.title}`}
                    >
                      <Plus aria-hidden="true" size={14} />
                    </button>
                  </div>
                </div>
                <div className="col-start-2 flex items-end justify-between gap-4 sm:col-start-3 sm:row-start-1 sm:flex-col sm:items-end">
                  <strong className="font-display text-2xl font-normal">{formatUSD(item.price * item.qty)}</strong>
                  <button
                    type="button"
                    onClick={() => remove(item.productId, item.variant)}
                    className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--muted)] hover:text-danger"
                  >
                    <Trash2 aria-hidden="true" size={13} />
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit border border-ink bg-white p-5 lg:sticky lg:top-28 lg:p-6">
            <p className="index-label text-cobalt">Order summary</p>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[var(--muted)]">Subtotal</span>
                <span className="font-bold">{formatUSD(total)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[var(--muted)]">Shipping</span>
                <span className="text-right text-xs">Calculated at checkout</span>
              </div>
            </div>
            <div className="mt-6 flex items-end justify-between border-t border-ink pt-5">
              <span className="text-sm font-bold">Estimated total</span>
              <strong className="font-display text-3xl font-normal text-cobalt">{formatUSD(total)}</strong>
            </div>
            <Link
              href="/checkout"
              className="btn-brand mt-6 flex min-h-13 w-full items-center justify-between border border-cobalt bg-cobalt px-5 text-xs text-white hover:border-ink hover:bg-ink"
            >
              Checkout
              <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link href="/shop" className="mt-4 block text-center text-[11px] font-bold uppercase tracking-[0.09em] hover:text-cobalt">
              Continue shopping
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}

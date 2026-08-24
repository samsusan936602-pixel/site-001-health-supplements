"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { loadStripe, type StripeEmbeddedCheckout } from "@stripe/stripe-js";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { ResilientImage as Image } from "@/components/ui/ResilientImage";
import { useCart, cartTotal } from "@/lib/store/cart";
import { formatUSD } from "@/lib/format";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? "");

export default function CheckoutPage() {
  const items = useCart((state) => state.items);
  const subtotal = cartTotal(items);
  const checkoutRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (items.length === 0 || !checkoutRef.current) return;

    let checkout: StripeEmbeddedCheckout | undefined;
    let cancelled = false;

    const mountCheckout = async () => {
      try {
        setLoading(true);
        setError(null);
        const stripe = await stripePromise;
        if (!stripe) throw new Error("Secure checkout is unavailable. Please try again shortly.");

        checkout = await stripe.createEmbeddedCheckoutPage({
          fetchClientSecret: async () => {
            const response = await fetch("/api/checkout/session", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({ items }),
            });
            const payload = await response.json() as { clientSecret?: string; error?: string };
            if (!response.ok || !payload.clientSecret) throw new Error(payload.error ?? "Unable to start checkout.");
            return payload.clientSecret;
          },
        });

        if (cancelled) {
          checkout.destroy();
          return;
        }
        checkout.mount(checkoutRef.current!);
      } catch (caught) {
        if (!cancelled) setError(caught instanceof Error ? caught.message : "Unable to start checkout.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void mountCheckout();
    return () => {
      cancelled = true;
      checkout?.destroy();
    };
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="site-shell flex min-h-[58dvh] flex-col items-start justify-center py-16">
        <p className="index-label text-cobalt">Checkout</p>
        <h1 className="mt-4 font-display text-6xl">Your cart is empty</h1>
        <p className="mt-4 max-w-md text-sm leading-6 text-[var(--muted)]">Add a product to your cart before checking out.</p>
        <Link href="/shop" className="btn-brand mt-7 inline-flex min-h-12 items-center gap-3 border border-ink bg-citron px-5 text-xs hover:bg-ink hover:text-white">
          <ArrowLeft aria-hidden="true" size={16} />
          Return to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="site-shell py-12 sm:py-16">
      <div className="border-b border-ink pb-8">
        <p className="index-label text-cobalt">Secure checkout</p>
        <h1 className="mt-4 font-display text-6xl leading-none sm:text-8xl">Checkout</h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          Enter your email, U.S. delivery address, and payment details securely through Stripe.
        </p>
      </div>

      <div className="grid gap-10 py-8 lg:grid-cols-[1fr_400px] lg:gap-16">
        <section aria-label="Secure payment form">
          <div className="flex gap-3 border border-ink bg-white p-5">
            <LockKeyhole aria-hidden="true" className="mt-0.5 shrink-0 text-cobalt" size={20} />
            <p className="text-sm leading-6">Stripe securely collects payment, contact, delivery, and tax information. We do not store card details.</p>
          </div>
          {loading ? <p className="mt-6 text-sm text-[var(--muted)]">Loading secure checkout…</p> : null}
          {error ? <p role="alert" className="mt-6 border border-danger bg-white p-4 text-sm text-danger">{error}</p> : null}
          <div ref={checkoutRef} className="mt-6 min-h-40" />
        </section>

        <aside className="h-fit border border-ink bg-white p-5 lg:sticky lg:top-28 lg:p-6">
          <p className="index-label text-cobalt">Order summary</p>
          <div className="mt-6">
            {items.map((item) => (
              <div key={`${item.productId}-${item.variant}`} className="grid grid-cols-[64px_1fr_auto] gap-3 border-b border-ink py-4 first:pt-0">
                <div className="relative size-16 border border-ink bg-white">
                  <Image src={item.image || "/images/placeholder.svg"} alt="" fill sizes="64px" className="object-contain p-1.5" />
                </div>
                <div className="min-w-0">
                  <p className="line-clamp-2 text-xs font-bold leading-4">{item.title}</p>
                  <p className="mt-1 text-[10px] text-[var(--muted)]">{item.variant} × {item.qty}</p>
                </div>
                <span className="text-xs font-bold">{formatUSD(item.price * item.qty)}</span>
              </div>
            ))}
          </div>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-[var(--muted)]">Subtotal</dt><dd>{formatUSD(subtotal)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-[var(--muted)]">Shipping</dt><dd className="text-right text-xs">Selected in checkout</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-[var(--muted)]">Tax</dt><dd className="text-right text-xs">Calculated by address</dd></div>
            <div className="flex items-end justify-between gap-4 border-t border-ink pt-5"><dt className="font-bold">Final total</dt><dd className="text-right text-xs">Shown securely in Stripe</dd></div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

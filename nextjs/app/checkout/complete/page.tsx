import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Order received",
  description: "Espina Trade order confirmation.",
};

export default function CheckoutCompletePage() {
  return (
    <main className="site-shell flex min-h-[58dvh] items-center py-16">
      <section className="max-w-2xl border border-ink bg-white p-7 sm:p-10">
        <CheckCircle2 aria-hidden="true" className="text-cobalt" size={36} />
        <p className="index-label mt-6 text-cobalt">Order received</p>
        <h1 className="mt-4 font-display text-5xl leading-none sm:text-7xl">Thank you for your order.</h1>
        <p className="mt-6 text-sm leading-7 text-[var(--muted)]">
          Your payment has been received. We will review and fulfill your order manually, and will contact you at the email address entered during checkout if we need anything else.
        </p>
        <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
          For order support, email <a className="underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> and include your order number from Stripe.
        </p>
        <Link href="/shop" className="btn-brand mt-8 inline-flex min-h-12 items-center border border-ink bg-citron px-5 text-xs hover:bg-ink hover:text-white">
          Continue shopping
        </Link>
      </section>
    </main>
  );
}

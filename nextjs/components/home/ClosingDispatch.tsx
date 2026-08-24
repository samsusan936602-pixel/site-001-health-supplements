import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export function ClosingDispatch() {
  return (
    <section className="border-b border-ink bg-citron text-ink">
      <div className="site-shell grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <h2 className="max-w-4xl font-display text-6xl leading-[0.88] tracking-[-0.045em] sm:text-8xl lg:text-9xl">
            Start with the shelf that matches your goal.
          </h2>
          <p className="mt-6 max-w-xl text-sm leading-6">
            Browse the full index, or email us if you want occasional product and category updates.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            href="/shop"
            className="btn-brand inline-flex min-h-13 items-center justify-between gap-10 border border-ink bg-ink px-6 text-xs text-white hover:bg-cobalt"
          >
            Browse products
            <ArrowRight aria-hidden="true" size={18} />
          </Link>
          <a
            href="mailto:support@espinatrade.com?subject=Espina Trade%20updates"
            className="btn-brand inline-flex min-h-13 items-center justify-between gap-10 border border-ink px-6 text-xs hover:bg-white"
          >
            Request updates
            <Mail aria-hidden="true" size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}

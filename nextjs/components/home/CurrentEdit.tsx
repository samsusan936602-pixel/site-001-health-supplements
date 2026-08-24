import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/api/types";
import { ProductCard } from "@/components/product/ProductCard";
import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

interface CurrentEditProps {
  products: Product[];
  loading: boolean;
  error: boolean;
}

export function CurrentEdit({ products, loading, error }: CurrentEditProps) {
  return (
    <section aria-labelledby="current-edit-heading" className="border-b border-ink bg-white py-16 sm:py-24">
      <div className="site-shell">
        <RevealOnScroll className="max-w-3xl">
          <h2 id="current-edit-heading" className="font-display text-5xl leading-[0.95] sm:text-7xl">
            The current edit
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">
            Four highly rated products from the live catalog. Ratings and review counts come directly from their product records.
          </p>
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-px border border-ink bg-ink sm:grid-cols-2 xl:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="min-h-[460px] bg-paper">
                  <div className="aspect-square skeleton-shimmer" />
                  <div className="space-y-3 p-5">
                    <div className="h-3 w-20 skeleton-shimmer" />
                    <div className="h-5 w-4/5 skeleton-shimmer" />
                    <div className="h-4 w-2/3 skeleton-shimmer" />
                  </div>
                </div>
              ))
            : products.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
        </div>

        {!loading && (error || products.length === 0) ? (
          <div className="border-x border-b border-ink bg-paper p-6">
            <p className="text-sm text-[var(--muted)]">
              The live edit could not be loaded here.
            </p>
            <Link className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-cobalt" href="/shop">
              Browse all products
              <ArrowUpRight aria-hidden="true" size={15} />
            </Link>
          </div>
        ) : null}

        <div className="mt-8 flex justify-end">
          <Link
            href="/shop"
            className="btn-brand inline-flex min-h-12 items-center gap-8 border border-ink px-5 text-xs hover:bg-citron"
          >
            See all 120
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { allProducts } from "@/lib/data/products";
import { categories } from "@/config/site";
import { ProductCard } from "@/components/product/ProductCard";

type SortOption = "featured" | "price-low" | "price-high" | "rating";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

function ShopContent() {
  const searchParams = useSearchParams();
  const activeCat = searchParams.get("cat") || "";
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const activeCategory = categories.find((category) => category.slug === activeCat);

  const filtered = useMemo(() => {
    const matching = activeCat
      ? allProducts.filter((product) => product.categorySlug === activeCat)
      : allProducts;
    const sorted = [...matching];

    switch (sortBy) {
      case "price-low":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
    }

    return sorted;
  }, [activeCat, sortBy]);

  const heading = activeCategory?.name || "The full index";
  const description = activeCategory?.description
    || "Browse all 120 retained products across vitamins, fitness, digestive health, joint support, heart health, and greens.";

  return (
    <div className="min-h-[70dvh]">
      <section className="border-b border-ink">
        <div className="site-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[1fr_0.75fr] lg:items-end lg:py-20">
          <div>
            <nav aria-label="Breadcrumb" className="text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
              <Link href="/" className="hover:text-cobalt">Home</Link>
              <span aria-hidden="true" className="mx-2">/</span>
              <span className="text-ink">{heading}</span>
            </nav>
            <h1 className="mt-6 font-display text-6xl leading-[0.88] sm:text-8xl lg:text-9xl">
              {heading}
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base">
            {description}
          </p>
        </div>
      </section>

      <nav aria-label="Shop categories" className="grid grid-cols-2 border-b border-ink sm:grid-cols-4 xl:grid-cols-7">
        <Link
          href="/shop"
          aria-current={!activeCat ? "page" : undefined}
          className={`flex min-h-16 items-center justify-between border-r border-b border-ink px-4 text-[11px] font-bold uppercase tracking-[0.09em] xl:border-b-0 ${!activeCat ? "bg-cobalt text-white" : "hover:bg-citron"}`}
        >
          All
          <span>120</span>
        </Link>
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/shop?cat=${category.slug}`}
            aria-current={activeCat === category.slug ? "page" : undefined}
            className={`flex min-h-16 items-center justify-between gap-3 border-r border-b border-ink px-4 text-[11px] font-bold uppercase tracking-[0.09em] xl:border-b-0 ${activeCat === category.slug ? "bg-cobalt text-white" : "hover:bg-citron"}`}
          >
            <span className="line-clamp-1">{category.name}</span>
            <span>20</span>
          </Link>
        ))}
      </nav>

      <section className="site-shell py-10 sm:py-14">
        <div className="mb-8 flex flex-col gap-4 border-y border-ink py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-bold">
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </p>
          <div className="flex items-center gap-3">
            <SlidersHorizontal aria-hidden="true" size={17} />
            <label htmlFor="sort" className="text-[11px] font-bold uppercase tracking-[0.1em]">
              Sort
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="h-11 min-w-48 rounded-none border border-ink bg-white px-3 text-sm outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/25"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        ) : (
          <div className="border border-ink bg-white p-8 sm:p-12">
            <h2 className="font-display text-4xl">No products in this view.</h2>
            <p className="mt-3 text-sm text-[var(--muted)]">Choose another category to continue browsing the index.</p>
            <Link
              href="/shop"
              className="btn-brand mt-7 inline-flex min-h-12 items-center gap-8 border border-ink bg-citron px-5 text-xs hover:bg-ink hover:text-white"
            >
              View all products
              <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={(
        <div className="site-shell py-16">
          <div className="mb-8 h-28 w-2/3 skeleton-shimmer" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="h-[460px] skeleton-shimmer" />
            ))}
          </div>
        </div>
      )}
    >
      <ShopContent />
    </Suspense>
  );
}

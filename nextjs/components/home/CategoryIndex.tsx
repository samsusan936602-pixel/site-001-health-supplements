import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/config/site";

const categoryStyles = [
  "hover:bg-citron",
  "hover:bg-coral",
  "hover:bg-white",
  "hover:bg-cobalt hover:text-white",
  "hover:bg-citron",
  "hover:bg-coral",
];

export function CategoryIndex() {
  return (
    <section aria-labelledby="category-index-heading" className="border-b border-ink">
      <div className="site-shell flex items-end justify-between gap-5 py-7">
        <h2 id="category-index-heading" className="font-display text-4xl leading-none sm:text-5xl">
          Shop by need
        </h2>
        <p className="hidden text-xs font-bold uppercase tracking-[0.1em] text-[var(--muted)] sm:block">
          20 products in every category
        </p>
      </div>
      <div className="grid grid-cols-2 border-t border-ink lg:grid-cols-6">
        {categories.map((category, index) => (
          <Link
            key={category.slug}
            href={`/shop?cat=${category.slug}`}
            className={`group flex min-h-36 flex-col justify-between border-b border-r border-ink p-4 transition-colors lg:min-h-44 lg:border-b-0 ${categoryStyles[index]}`}
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-current/65">
              20 products
            </span>
            <span className="flex items-end justify-between gap-3 text-sm font-bold leading-tight">
              {category.name}
              <ArrowUpRight aria-hidden="true" className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={19} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

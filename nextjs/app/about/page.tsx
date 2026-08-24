import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { ResilientImage as Image } from "@/components/ui/ResilientImage";
import { siteConfig } from "@/config/site";

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-ink">
        <div className="site-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:py-20">
          <div>
            <p className="index-label text-coral">About the index</p>
            <h1 className="mt-5 max-w-4xl font-display text-6xl leading-[0.88] sm:text-8xl lg:text-9xl">
              A smaller shelf, organized with more care.
            </h1>
          </div>
          <p className="max-w-xl text-base leading-7 text-[var(--muted)]">
            Espina Trade brings 120 real supplement listings into six balanced categories so product details, variants, prices, and imagery are easier to compare.
          </p>
        </div>
      </section>

      <section className="grid border-b border-ink lg:grid-cols-2">
        <div className="relative min-h-[460px] overflow-hidden border-b border-ink bg-cobalt lg:min-h-[620px] lg:border-r lg:border-b-0">
          <Image
            src="https://cdn.shopify.com/s/files/1/1866/1287/files/Product-Shopify_0e20a1ea-58c1-42df-a573-5f27c20e1397.jpg?v=1783550036"
            alt="Organic psyllium husk powder from the Espina Trade catalog"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-contain p-12 sm:p-20"
          />
        </div>
        <div className="flex flex-col justify-between bg-paper p-5 sm:p-10 lg:p-14">
          <div>
            <h2 className="font-display text-5xl leading-[0.95] sm:text-7xl">What the catalog preserves</h2>
            <div className="mt-9 space-y-0 border-t border-ink">
              {[
                ["Real source products", "Product IDs, slugs, prices, images, variants, specifications, and reviews remain tied to the retained source records."],
                ["Balanced categories", "Vitamins, fitness, digestive, joint, heart, and greens each contain 20 products."],
                ["Clear availability", "Every retained listing includes at least one available variant with a valid price."],
              ].map(([title, body]) => (
                <div key={title} className="grid gap-3 border-b border-ink py-6 sm:grid-cols-[0.7fr_1fr]">
                  <h3 className="font-body text-sm font-bold tracking-normal">{title}</h3>
                  <p className="text-sm leading-6 text-[var(--muted)]">{body}</p>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/shop"
            className="btn-brand mt-10 inline-flex min-h-12 w-fit items-center gap-8 border border-ink bg-citron px-5 text-xs hover:bg-ink hover:text-white"
          >
            Browse the index
            <ArrowUpRight aria-hidden="true" size={17} />
          </Link>
        </div>
      </section>

      <section id="contact" className="bg-white">
        <div className="site-shell grid gap-8 py-14 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="font-display text-6xl leading-none sm:text-8xl">Questions about a listing?</h2>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--muted)]">
              Email the Espina Trade support address with the product name or URL. Do not include payment or sensitive health information.
            </p>
          </div>
          <a
            href={`mailto:${siteConfig.email}?subject=Espina Trade%20product%20question`}
            className="btn-brand inline-flex min-h-13 items-center gap-8 border border-cobalt bg-cobalt px-6 text-xs text-white hover:border-ink hover:bg-ink"
          >
            Email support
            <Mail aria-hidden="true" size={17} />
          </a>
        </div>
      </section>
    </div>
  );
}

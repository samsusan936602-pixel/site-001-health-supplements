"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ShoppingBag, Star } from "lucide-react";
import { ResilientImage as Image } from "@/components/ui/ResilientImage";
import { useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";
import { useToast } from "@/components/ui/Toast";
import { formatUSD } from "@/lib/format";

interface ProductCardProduct {
  id: string;
  title: string;
  description?: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  rating?: number;
  reviewCount?: number;
  badge?: string;
  category?: string;
  variants?: { title: string; price?: number; available: boolean }[];
}

export function ProductCard({ product, index = 0 }: { product: ProductCardProduct; index?: number }) {
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();
  const add = useCart((state) => state.add);
  const setCart = useUI((state) => state.setCart);
  const { showToast } = useToast();
  const firstAvailableVariant = product.variants?.find((variant) => variant.available);
  const image = hovered && product.images[1]
    ? product.images[1]
    : product.images[0] || "/images/placeholder.svg";

  const handleQuickAdd = () => {
    if (product.variants?.length && !firstAvailableVariant) return;

    add({
      productId: product.id,
      title: product.title,
      price: firstAvailableVariant?.price ?? product.price,
      image: product.images[0] || "",
      qty: 1,
      variant: firstAvailableVariant?.title || "Default",
    });
    showToast(`Added ${product.title} to cart`);
    setCart(true);
  };

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: reduceMotion ? 0 : 0.42, delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
      className="group flex h-full flex-col border border-ink bg-paper"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-square overflow-hidden border-b border-ink bg-white">
          <Image
            src={image}
            alt={product.title}
            fill
            sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
            className="object-contain p-7 transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-[1.02]"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex min-h-5 items-center justify-between gap-3">
          {product.rating ? (
            <div className="flex items-center gap-1.5 text-[11px] text-[var(--muted)]">
              <Star aria-hidden="true" size={12} className="fill-cobalt text-cobalt" />
              <span className="font-bold text-ink">{product.rating.toFixed(1)}</span>
              <span>({product.reviewCount || 0})</span>
            </div>
          ) : <span />}
          {product.badge ? (
            <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-coral">{product.badge}</span>
          ) : null}
        </div>

        <Link href={`/product/${product.id}`} className="mt-3 flex items-start justify-between gap-4 hover:text-cobalt">
          <h3 className="line-clamp-2 min-h-10 text-sm font-bold leading-5">{product.title}</h3>
          <ArrowUpRight aria-hidden="true" className="mt-0.5 shrink-0" size={17} />
        </Link>
        <p className="mt-2 line-clamp-2 text-xs leading-5 text-[var(--muted)]">{product.description || ""}</p>

        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">From</p>
            <p className="mt-1 font-display text-2xl leading-none">{formatUSD(product.price)}</p>
          </div>
          {product.compareAtPrice ? (
            <span className="text-xs text-[var(--muted)] line-through">{formatUSD(product.compareAtPrice)}</span>
          ) : null}
        </div>
      </div>

      <button
        type="button"
        onClick={handleQuickAdd}
        disabled={Boolean(product.variants?.length && !firstAvailableVariant)}
        className="btn-brand flex min-h-12 items-center justify-center gap-2 border-t border-ink bg-citron px-4 text-[11px] hover:bg-ink hover:text-white disabled:bg-[var(--wash)] disabled:text-[var(--muted)]"
      >
        <ShoppingBag aria-hidden="true" size={15} />
        {product.variants?.length && !firstAvailableVariant ? "Unavailable" : "Quick add"}
      </button>
    </motion.article>
  );
}

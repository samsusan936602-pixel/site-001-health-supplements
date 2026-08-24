"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion } from "framer-motion";
import { Check, Minus, Plus, Star, ZoomIn } from "lucide-react";
import { ResilientImage as Image } from "@/components/ui/ResilientImage";
import { formatUSD } from "@/lib/format";
import type { Product } from "@/lib/api/types";
import { useCart } from "@/lib/store/cart";
import { useUI } from "@/lib/store/ui";

const PLACEHOLDER_IMAGE = "/images/placeholder.svg";

export function ProductDetailClient({ product }: { product: Product }) {
  const firstAvailableVariant = product.variants.findIndex((variant) => variant.available);
  const [selectedVariant, setSelectedVariant] = useState(Math.max(0, firstAvailableVariant));
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const detailsRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const imageScale = useMotionValue(1);
  const imageOriginX = useMotionValue(0.5);
  const imageOriginY = useMotionValue(0.5);
  const add = useCart((state) => state.add);
  const setCart = useUI((state) => state.setCart);

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;

    const observer = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(details);
    return () => observer.disconnect();
  }, []);

  const images = product.images.length > 0 ? product.images : [PLACEHOLDER_IMAGE];
  const variant = product.variants[selectedVariant];
  const price = variant?.price ?? product.price;
  const variantTitle = variant?.title ?? "Default";
  const canPurchase = product.variants.length === 0 || Boolean(variant?.available);
  const specEntries = Object.entries(product.specs || {});

  const addToCart = (quantity: number) => {
    if (!canPurchase) return;

    add({
      productId: product.id,
      title: product.title,
      price,
      image: images[0],
      qty: quantity,
      variant: variantTitle,
    });
    setCart(true);
  };

  const updateZoomOrigin = (event: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    imageOriginX.set((event.clientX - rect.left) / rect.width);
    imageOriginY.set((event.clientY - rect.top) / rect.height);
  };

  return (
    <div className="pb-16 sm:pb-24">
      <div className="site-shell py-6 sm:py-9">
        <nav className="text-[11px] font-bold uppercase tracking-[0.09em] text-[var(--muted)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-cobalt">Home</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <Link href="/shop" className="hover:text-cobalt">Shop</Link>
          <span aria-hidden="true" className="mx-2">/</span>
          <span className="text-ink">{product.category}</span>
        </nav>
      </div>

      <div className="site-shell grid gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        <div className="flex min-w-0 flex-col-reverse gap-3 sm:flex-row">
          {images.length > 1 ? (
            <div className="flex gap-2 overflow-x-auto sm:max-h-[680px] sm:w-20 sm:flex-col sm:overflow-y-auto">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={`relative size-16 shrink-0 overflow-hidden border bg-white sm:size-20 ${index === activeImage ? "border-2 border-cobalt" : "border-ink"}`}
                  aria-label={`View image ${index + 1} of ${images.length}`}
                  aria-pressed={index === activeImage}
                >
                  <Image src={image} alt="" fill sizes="80px" className="object-contain p-1.5" />
                </button>
              ))}
            </div>
          ) : null}

          <div
            className="relative aspect-square min-w-0 flex-1 cursor-zoom-in overflow-hidden border border-ink bg-white"
            onMouseEnter={() => {
              if (!reduceMotion) imageScale.set(1.8);
            }}
            onMouseLeave={() => imageScale.set(1)}
            onMouseMove={updateZoomOrigin}
          >
            <motion.div
              className="absolute inset-0"
              style={{ scale: imageScale, originX: imageOriginX, originY: imageOriginY }}
            >
              <Image
                src={images[activeImage]}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 55vw"
                className="object-contain p-6 sm:p-10"
              />
            </motion.div>
            <div className="absolute right-3 bottom-3 flex items-center gap-2 border border-ink bg-paper px-3 py-2 text-[10px] font-bold uppercase tracking-[0.08em]">
              <ZoomIn aria-hidden="true" size={14} />
              {activeImage + 1} / {images.length}
            </div>
          </div>
        </div>

        <div ref={detailsRef}>
          <div className="lg:sticky lg:top-28">
            <Link
              href={`/shop?cat=${product.categorySlug}`}
              className="text-[11px] font-bold uppercase tracking-[0.11em] text-cobalt hover:text-ink"
            >
              {product.category}
            </Link>
            <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[0.94] sm:text-6xl">
              {product.title}
            </h1>

            {product.rating > 0 && product.reviewCount > 0 ? (
              <div className="mt-5 flex items-center gap-2 text-xs">
                <Star aria-hidden="true" size={14} className="fill-cobalt text-cobalt" />
                <strong>{product.rating.toFixed(1)}</strong>
                <span className="text-[var(--muted)]">from {product.reviewCount} ratings</span>
              </div>
            ) : null}

            <p className="mt-6 font-display text-4xl leading-none text-cobalt">{formatUSD(price)}</p>
            <p className="mt-5 max-w-xl text-sm leading-6 text-[var(--muted)]">{product.description}</p>

            {product.variants.length > 1 ? (
              <fieldset className="mt-8">
                <legend className="text-xs font-bold uppercase tracking-[0.1em]">Choose an option</legend>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {product.variants.map((option, index) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariant(index);
                        setActiveImage(0);
                      }}
                      className={`min-h-12 border px-3 py-2 text-left text-xs font-bold transition-colors ${
                        index === selectedVariant
                          ? "border-cobalt bg-cobalt text-white"
                          : "border-ink bg-transparent hover:bg-citron"
                      } disabled:cursor-not-allowed disabled:bg-[var(--wash)] disabled:text-[var(--muted)]`}
                      disabled={!option.available}
                      aria-pressed={index === selectedVariant}
                    >
                      <span className="block">{option.title}</span>
                      <span className="mt-1 block text-[10px] font-medium opacity-70">
                        {option.available ? formatUSD(option.price) : "Unavailable"}
                      </span>
                    </button>
                  ))}
                </div>
              </fieldset>
            ) : null}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-13 w-full border border-ink bg-white sm:w-auto">
                <button
                  type="button"
                  onClick={() => setQty((quantity) => Math.max(1, quantity - 1))}
                  className="grid w-12 place-items-center hover:bg-citron"
                  aria-label="Decrease quantity"
                >
                  <Minus aria-hidden="true" size={16} />
                </button>
                <span className="grid min-w-12 place-items-center border-x border-ink text-sm font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((quantity) => quantity + 1)}
                  className="grid w-12 place-items-center hover:bg-citron"
                  aria-label="Increase quantity"
                >
                  <Plus aria-hidden="true" size={16} />
                </button>
              </div>
              <button
                type="button"
                onClick={() => addToCart(qty)}
                disabled={!canPurchase}
                className="btn-brand min-h-13 flex-1 border border-cobalt bg-cobalt px-6 text-xs text-white hover:border-ink hover:bg-ink disabled:border-[var(--line)] disabled:bg-[var(--wash)] disabled:text-[var(--muted)]"
              >
                {canPurchase ? "Add to cart" : "Currently unavailable"}
              </button>
            </div>
            <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
              Taxes and final shipping charges are calculated securely at checkout.
            </p>

            <div className="mt-5 grid border border-ink bg-paper text-xs sm:grid-cols-2">
              <div className="flex gap-2 border-b border-ink p-4 sm:border-r sm:border-b-0">
                <Check aria-hidden="true" className="mt-0.5 shrink-0 text-cobalt" size={15} />
                <span>U.S. delivery options are shown at checkout.</span>
              </div>
              <div className="flex gap-2 p-4">
                <Check aria-hidden="true" className="mt-0.5 shrink-0 text-cobalt" size={15} />
                <span>See our Returns &amp; Refunds policy before ordering.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="mt-16 border-y border-ink bg-white sm:mt-24">
        <div className="site-shell grid gap-8 py-12 sm:py-16 lg:grid-cols-[0.7fr_1.3fr]">
          <h2 className="font-display text-5xl leading-none sm:text-6xl">Product notes</h2>
          <div className="space-y-5 text-sm leading-7 text-[var(--muted)]">
            <p>{product.longDescription || product.description}</p>
            {product.materials.length > 0 ? (
              <div className="border-t border-ink pt-5">
                <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-ink">Listed materials and ingredients</h3>
                <p className="mt-2">{product.materials.join(", ")}</p>
              </div>
            ) : null}
            <div className="border border-ink bg-paper p-5 text-ink">
              <h3 className="text-xs font-bold uppercase tracking-[0.1em]">Source and health notice</h3>
              <p className="mt-3">
                Product details and reviews are reproduced from source listings and are not independently
                substantiated by Espina Trade. Check the current physical label before use.
              </p>
              <p className="mt-3 font-bold">
                Statements about dietary supplements have not been evaluated by the Food and Drug
                Administration. Products are not intended to diagnose, treat, cure, or prevent any disease.
              </p>
              <Link href="/disclaimer" className="mt-3 inline-block font-bold text-cobalt underline underline-offset-4">
                Read the full health &amp; product disclaimer
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="site-shell py-14 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl leading-none">Specifications</h2>
            {specEntries.length > 0 ? (
              <dl className="mt-7 grid gap-3 sm:grid-cols-2">
                {specEntries.map(([key, value]) => (
                  <div key={key} className="min-h-28 border border-ink bg-white p-4">
                    <dt className="text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">{key}</dt>
                    <dd className="mt-4 text-sm font-bold leading-5">{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-5 text-sm text-[var(--muted)]">No additional specifications are listed for this product.</p>
            )}
          </div>

          <div>
            <div className="flex items-end justify-between gap-5">
              <h2 className="font-display text-5xl leading-none">Written reviews</h2>
              {product.rating > 0 ? (
                <p className="font-display text-3xl text-cobalt">{product.rating.toFixed(1)}</p>
              ) : null}
            </div>
            {product.reviews.length > 0 ? (
              <div className="mt-7 space-y-3">
                {product.reviews.slice(0, 3).map((review) => (
                  <article key={review.id} className="border border-ink bg-white p-5">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-body text-sm font-bold tracking-normal">{review.title}</h3>
                      <span className="shrink-0 text-xs font-bold text-cobalt">{review.rating} / 5</span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{review.body}</p>
                    <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--muted)]">
                      {review.author}{review.verified ? ", source listing marked verified" : ", source listing review"}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm text-[var(--muted)]">No written reviews are available for this product yet.</p>
            )}
          </div>
        </div>
      </section>

      {showStickyBar ? (
        <div className="fixed right-0 bottom-0 left-0 z-50 border-t border-ink bg-white px-4 py-3 md:hidden">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold">{product.title}</p>
              <p className="mt-0.5 text-sm font-bold text-cobalt">{formatUSD(price)}</p>
            </div>
            <button
              type="button"
              onClick={() => addToCart(1)}
              disabled={!canPurchase}
              className="btn-brand min-h-11 shrink-0 border border-cobalt bg-cobalt px-5 text-[11px] text-white disabled:border-[var(--line)] disabled:bg-[var(--wash)] disabled:text-[var(--muted)]"
            >
              {canPurchase ? "Add to cart" : "Unavailable"}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

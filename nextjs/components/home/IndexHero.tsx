"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ResilientImage as Image } from "@/components/ui/ResilientImage";

const heroProducts = [
  {
    id: "creatine-powder",
    title: "Micronized Creatine Monohydrate",
    image: "https://cdn.shopify.com/s/files/1/0066/7569/3639/files/NM_HL000822_PK002616_CREATINE_MONOHYDRATE_front_nf.png?v=1774475293",
    className: "right-[5%] bottom-[5%] w-[62%] sm:right-[7%] sm:w-[58%]",
    priority: true,
  },
  {
    id: "vital-proteins-creatine",
    title: "Vital Proteins Creatine",
    image: "https://cdn.shopify.com/s/files/1/2074/9385/files/1_HERO_Creatine_2821bd61-c70a-4d55-a88f-40a37a937f24.jpg?v=1775766021",
    className: "bottom-[4%] left-[3%] w-[39%] sm:left-[5%] sm:w-[35%]",
    priority: false,
  },
];

export function IndexHero() {
  const reduceMotion = useReducedMotion();
  const enter = reduceMotion ? false : { opacity: 0, y: 22 };

  return (
    <section className="border-b border-ink">
      <div className="grid min-h-[calc(100dvh-100px)] lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col justify-between border-b border-ink px-4 py-10 sm:px-8 lg:border-r lg:border-b-0 lg:px-[max(2rem,calc((100vw-1440px)/2))] lg:py-14">
          <div>
            <motion.p
              initial={enter}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="index-label text-coral"
            >
              The supplement index
            </motion.p>
            <motion.h1
              initial={enter}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: reduceMotion ? 0 : 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 max-w-[830px] font-body text-[clamp(3.9rem,8vw,8.25rem)] font-semibold leading-[0.84] tracking-[-0.075em]"
            >
              Supplements,
              <span className="block font-display font-normal italic leading-[0.96] tracking-[-0.045em] text-cobalt">
                made clearer.
              </span>
            </motion.h1>
          </div>

          <motion.div
            initial={enter}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid gap-7 border-t border-ink pt-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end"
          >
            <p className="max-w-xl text-base leading-7 sm:text-lg">
              Compare 120 products across six practical categories, with the details that help you make a more informed choice.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="text-xs font-bold uppercase tracking-[0.1em] underline decoration-1 underline-offset-4 hover:text-cobalt"
              >
                How the index works
              </Link>
              <Link
                href="/shop"
                className="btn-brand inline-flex min-h-13 items-center gap-8 border border-ink bg-ink px-6 text-xs text-white hover:bg-citron hover:text-ink"
              >
                Shop the index
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, delay: reduceMotion ? 0 : 0.12 }}
          className="relative min-h-[500px] overflow-hidden bg-cobalt sm:min-h-[620px] lg:min-h-0"
        >
          <div className="absolute top-5 left-5 z-10 max-w-[12rem] border border-ink bg-citron px-3 py-2 text-[10px] font-bold uppercase tracking-[0.11em] sm:top-7 sm:left-7">
            From the fitness shelf
          </div>
          <p className="absolute top-20 left-5 z-10 max-w-[11rem] font-display text-2xl leading-[1.02] text-white sm:top-24 sm:left-7 sm:text-3xl">
            Two real products. One easier place to compare.
          </p>

          {heroProducts.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              aria-label={`View ${product.title}`}
              className={`absolute aspect-[4/5] ${product.className}`}
            >
              <Image
                src={product.image}
                alt={product.title}
                fill
                priority={product.priority}
                quality={product.priority ? 85 : undefined}
                sizes="(max-width: 1023px) 55vw, 34vw"
                className="object-contain drop-shadow-[18px_26px_18px_rgba(8,20,51,0.24)] transition-transform duration-300 hover:-translate-y-2"
              />
            </Link>
          ))}

          <div className="absolute right-5 bottom-5 left-5 z-10 flex items-center justify-between border border-ink bg-paper p-3 text-[10px] font-bold uppercase tracking-[0.1em] sm:right-7 sm:bottom-7 sm:left-auto sm:w-56">
            <span>Real catalog imagery</span>
            <ArrowUpRight aria-hidden="true" size={15} />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api/client";
import type { Product } from "@/lib/api/types";
import { IndexHero } from "@/components/home/IndexHero";
import { CurrentEdit } from "@/components/home/CurrentEdit";
import { SelectionStandards } from "@/components/home/SelectionStandards";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { ClosingDispatch } from "@/components/home/ClosingDispatch";

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;

    api.getProducts({ sort: "rating", limit: 4 })
      .then((result) => {
        if (!active) return;
        setProducts(result);
        setLoadError(false);
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <IndexHero />
      <CategoryIndex />
      <CurrentEdit products={products} loading={loading} error={loadError} />
      <SelectionStandards />
      <ClosingDispatch />
    </>
  );
}

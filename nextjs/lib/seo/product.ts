import type { Metadata } from 'next';
import { siteConfig } from '../../config/site.ts';
import type { Product } from '../api/types.ts';
import { products } from '../data/products.ts';

type ProductOfferJsonLd = {
  '@type': 'Offer';
  sku: string;
  name: string;
  url: string;
  priceCurrency: 'USD';
  price: number;
  availability: 'https://schema.org/InStock' | 'https://schema.org/OutOfStock';
  itemCondition: 'https://schema.org/NewCondition';
  seller: { '@type': 'Organization'; name: string };
};

export type ProductJsonLd = {
  '@context': 'https://schema.org';
  '@type': 'Product';
  '@id': string;
  name: string;
  sku: string;
  url: string;
  image: string[];
  description: string;
  category: string;
  brand: { '@type': 'Brand'; name: string };
  offers: ProductOfferJsonLd[];
  aggregateRating?: {
    '@type': 'AggregateRating';
    ratingValue: number;
    reviewCount: number;
    bestRating: 5;
    worstRating: 1;
  };
  review?: Array<{
    '@type': 'Review';
    author: { '@type': 'Person'; name: string };
    datePublished: string;
    name: string;
    reviewBody: string;
    reviewRating: { '@type': 'Rating'; ratingValue: number; bestRating: 5; worstRating: 1 };
  }>;
};

const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&quot;': '"',
  '&#39;': "'",
  '&lt;': '<',
  '&gt;': '>',
  '&nbsp;': ' ',
};

function plainText(value: string): string {
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(amp|quot|#39|lt|gt|nbsp);/g, (entity) => HTML_ENTITIES[entity] ?? entity)
    .replace(/\s+/g, ' ')
    .trim();
}

function descriptionFor(product: Product, maxLength = 160): string {
  const description = plainText(product.description || product.longDescription);
  if (description.length <= maxLength) return description;
  return `${description.slice(0, maxLength - 1).trimEnd()}…`;
}

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function getProductUrl(id: string): string {
  return `${siteConfig.url}/product/${encodeURIComponent(id)}`;
}

export function getProductMetadata(product: Product): Metadata {
  const path = `/product/${product.id}`;
  const image = product.images[0];

  return {
    title: product.title,
    description: descriptionFor(product),
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      title: `${product.title} | ${siteConfig.name}`,
      description: descriptionFor(product),
      images: image ? [{ url: image, alt: product.title }] : undefined,
    },
  };
}

export function getProductJsonLd(product: Product): ProductJsonLd {
  const url = getProductUrl(product.id);
  const variants = product.variants.length > 0
    ? product.variants
    : [{ id: product.id, title: 'Default', price: product.price, available: true }];

  const jsonLd: ProductJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.title,
    sku: product.id,
    url,
    image: product.images,
    description: descriptionFor(product, 5000),
    category: product.category,
    brand: { '@type': 'Brand', name: siteConfig.name },
    offers: variants.map((variant) => ({
      '@type': 'Offer',
      sku: variant.id,
      name: variant.title,
      url,
      priceCurrency: 'USD',
      price: variant.price,
      availability: variant.available
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      seller: { '@type': 'Organization', name: siteConfig.name },
    })),
  };

  if (product.rating > 0 && product.reviewCount > 0) {
    jsonLd.aggregateRating = {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  if (product.reviews.length > 0) {
    jsonLd.review = product.reviews.map((review) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: review.author },
      datePublished: review.date,
      name: review.title,
      reviewBody: review.body,
      reviewRating: {
        '@type': 'Rating',
        ratingValue: review.rating,
        bestRating: 5,
        worstRating: 1,
      },
    }));
  }

  return jsonLd;
}

export function serializeJsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

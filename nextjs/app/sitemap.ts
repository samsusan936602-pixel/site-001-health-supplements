import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { products } from '@/lib/data/products';

const PUBLIC_ROUTES = [
  '',
  '/shop',
  '/about',
  '/privacy',
  '/terms',
  '/refund',
  '/returns',
  '/shipping',
  '/disclaimer',
  '/accessibility',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = PUBLIC_ROUTES.map((path, index) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: index < 2 ? 'daily' : index === 2 ? 'monthly' : 'yearly',
    priority: index === 0 ? 1 : index === 1 ? 0.9 : index === 2 ? 0.6 : 0.3,
  }));

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}/product/${encodeURIComponent(product.id)}`,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticPages, ...productPages];
}

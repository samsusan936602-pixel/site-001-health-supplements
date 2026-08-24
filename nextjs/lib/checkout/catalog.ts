import { products } from '../data/products.ts';

export interface CheckoutCartInput {
  productId: string;
  variant: string;
  qty: number;
  price?: number;
  title?: string;
}

export interface CheckoutCatalogItem {
  productId: string;
  productName: string;
  variantName: string;
  quantity: number;
  unitAmount: number;
  image: string;
}

export function normalizeCheckoutItems(items: CheckoutCartInput[]): CheckoutCatalogItem[] {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Your cart is empty.');
  }

  return items.map((item) => {
    if (!Number.isInteger(item.qty) || item.qty < 1 || item.qty > 100) {
      throw new Error('Each item quantity must be between 1 and 100.');
    }

    const product = products.find((candidate) => candidate.id === item.productId);
    const variant = product?.variants.find((candidate) => candidate.title === item.variant && candidate.available);

    if (!product || !variant) {
      throw new Error('Each cart item must match an available catalog variant.');
    }

    return {
      productId: product.id,
      productName: product.title,
      variantName: variant.title,
      quantity: item.qty,
      unitAmount: Math.round(variant.price * 100),
      image: product.images[0] || '',
    };
  });
}

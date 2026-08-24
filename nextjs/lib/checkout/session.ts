import { siteConfig } from '../../config/site.ts';
import type { CheckoutCatalogItem } from './catalog.ts';

const currency = 'usd';

function shippingOption(displayName: string, amount: number, minimumDays: number, maximumDays: number) {
  return {
    shipping_rate_data: {
      type: 'fixed_amount' as const,
      display_name: displayName,
      fixed_amount: { amount, currency },
      delivery_estimate: {
        minimum: { unit: 'business_day' as const, value: minimumDays },
        maximum: { unit: 'business_day' as const, value: maximumDays },
      },
    },
  };
}

export function createCheckoutSessionParams(items: CheckoutCatalogItem[], origin: string) {
  const subtotal = items.reduce((total, item) => total + item.unitAmount * item.quantity, 0);
  const standardShippingAmount = Math.round(siteConfig.shipping.standardRate * 100);

  return {
    mode: 'payment' as const,
    ui_mode: 'embedded_page' as const,
    redirect_on_completion: 'always' as const,
    return_url: `${origin}/checkout/complete?session_id={CHECKOUT_SESSION_ID}`,
    adaptive_pricing: { enabled: false },
    automatic_tax: { enabled: true },
    shipping_address_collection: { allowed_countries: ['US'] },
    billing_address_collection: 'required' as const,
    customer_creation: 'always' as const,
    line_items: items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency,
        unit_amount: item.unitAmount,
        product_data: {
          name: `${item.productName} — ${item.variantName}`,
          images: item.image ? [item.image] : [],
          metadata: {
            product_id: item.productId,
            variant: item.variantName,
          },
        },
      },
    })),
    shipping_options: [
      subtotal >= Math.round(siteConfig.shipping.freeThreshold * 100)
        ? shippingOption('Free standard shipping', 0, 3, 7)
        : shippingOption('Standard shipping', standardShippingAmount, 3, 7),
      shippingOption('Expedited shipping', Math.round(siteConfig.shipping.expeditedRate * 100), 2, 4),
      shippingOption('Overnight shipping', Math.round(siteConfig.shipping.overnightRate * 100), 1, 2),
    ],
    metadata: {
      fulfillment: 'manual',
      catalog: 'espinatrade',
    },
  };
}

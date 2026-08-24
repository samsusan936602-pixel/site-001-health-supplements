import test from 'node:test';
import assert from 'node:assert/strict';
import { createCheckoutSessionParams } from '../lib/checkout/session.ts';

const item = {
  productId: 'creatine-powder',
  productName: 'Micronized Creatine Monohydrate 5 g Drink Mix Powder',
  variantName: '40',
  quantity: 1,
  unitAmount: 2199,
  image: 'https://example.com/creatine.png',
};

test('creates a USD embedded Checkout session with US-only address collection and automatic tax', () => {
  const params = createCheckoutSessionParams([item], 'https://espinatrade.com');

  assert.equal(params.mode, 'payment');
  assert.equal(params.ui_mode, 'embedded_page');
  assert.equal(params.adaptive_pricing.enabled, false);
  assert.deepEqual(params.automatic_tax, { enabled: true });
  assert.deepEqual(params.shipping_address_collection, { allowed_countries: ['US'] });
  assert.equal(params.redirect_on_completion, 'always');
  assert.equal(params.return_url, 'https://espinatrade.com/checkout/complete?session_id={CHECKOUT_SESSION_ID}');
  assert.equal(params.line_items[0]?.price_data.currency, 'usd');
  assert.equal(params.line_items[0]?.price_data.unit_amount, 2199);
  assert.equal(params.line_items[0]?.price_data.product_data.name, 'Micronized Creatine Monohydrate 5 g Drink Mix Powder — 40');
  assert.deepEqual(params.shipping_options.map((option) => option.shipping_rate_data.display_name), [
    'Standard shipping',
    'Expedited shipping',
    'Overnight shipping',
  ]);
});

test('applies the free-shipping threshold from the site rules', () => {
  const params = createCheckoutSessionParams([{ ...item, quantity: 3 }], 'https://espinatrade.com');

  assert.equal(params.shipping_options[0]?.shipping_rate_data.display_name, 'Free standard shipping');
  assert.equal(params.shipping_options[0]?.shipping_rate_data.fixed_amount.amount, 0);
});

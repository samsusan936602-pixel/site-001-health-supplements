import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeCheckoutItems } from '../lib/checkout/catalog.ts';

test('uses the catalog price instead of a client supplied price', () => {
  const items = normalizeCheckoutItems([
    {
      productId: 'creatine-powder',
      variant: '40',
      qty: 2,
      price: 0.01,
      title: 'Altered client title',
    },
  ]);

  assert.deepEqual(items, [
    {
      productId: 'creatine-powder',
      productName: 'Micronized Creatine Monohydrate 5 g Drink Mix Powder',
      variantName: '40',
      quantity: 2,
      unitAmount: 2199,
      image: 'https://cdn.shopify.com/s/files/1/0066/7569/3639/files/NM_HL000822_PK002616_CREATINE_MONOHYDRATE_front_nf.png?v=1774475293',
    },
  ]);
});

test('rejects a cart item that is not an available catalog variant', () => {
  assert.throws(
    () => normalizeCheckoutItems([{ productId: 'creatine-powder', variant: 'not-a-variant', qty: 1 }]),
    /available catalog variant/,
  );
});

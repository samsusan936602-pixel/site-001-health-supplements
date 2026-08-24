import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getProductById,
  getProductJsonLd,
  getProductMetadata,
  getProductUrl,
  serializeJsonLd,
} from '../lib/seo/product.ts';

test('finds products and creates canonical metadata', () => {
  const product = getProductById('creatine-powder');

  assert.ok(product);
  assert.equal(getProductUrl(product.id), 'https://espinatrade.com/product/creatine-powder');

  const metadata = getProductMetadata(product);
  const openGraphImages = metadata.openGraph?.images as Array<{ url: string }>;
  assert.equal(metadata.alternates?.canonical, '/product/creatine-powder');
  assert.equal(metadata.openGraph?.url, '/product/creatine-powder');
  assert.equal(openGraphImages[0]?.url, product.images[0]);
});

test('creates Product JSON-LD with one offer per variant and real availability', () => {
  const product = getProductById('collagen-sparkling-waters');

  assert.ok(product);
  const jsonLd = getProductJsonLd(product);

  assert.equal(jsonLd['@type'], 'Product');
  assert.equal(jsonLd.offers.length, product.variants.length);
  assert.ok(product.variants.some((variant) => variant.available));
  assert.ok(product.variants.some((variant) => !variant.available));
  product.variants.forEach((variant, index) => {
    assert.equal(
      jsonLd.offers[index].availability,
      variant.available ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    );
  });
  assert.equal(jsonLd.aggregateRating?.ratingValue, product.rating);
  assert.equal('review' in jsonLd, false);
});

test('serializes JSON-LD without leaving literal less-than characters', () => {
  assert.equal(serializeJsonLd({ value: '</script>' }), '{"value":"\\u003c/script>"}');
});

test('returns undefined for an unknown product', () => {
  assert.equal(getProductById('not-a-real-product'), undefined);
});

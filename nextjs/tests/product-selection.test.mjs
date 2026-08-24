import test from 'node:test';
import assert from 'node:assert/strict';

import {
  evaluateProduct,
  readImageDimensions,
  selectByCategory,
} from '../scripts/select-products.mjs';

function pngHeader(width, height) {
  const buffer = Buffer.alloc(24);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buffer);
  buffer.write('IHDR', 12, 'ascii');
  buffer.writeUInt32BE(width, 16);
  buffer.writeUInt32BE(height, 20);
  return buffer;
}

function jpegHeader(width, height) {
  return Buffer.from([
    0xff, 0xd8,
    0xff, 0xc0, 0x00, 0x11, 0x08,
    (height >> 8) & 0xff, height & 0xff,
    (width >> 8) & 0xff, width & 0xff,
    0x03, 0x01, 0x11, 0x00, 0x02, 0x11, 0x00, 0x03, 0x11, 0x00,
    0xff, 0xd9,
  ]);
}

function webpVp8xHeader(width, height) {
  const buffer = Buffer.alloc(30);
  buffer.write('RIFF', 0, 'ascii');
  buffer.writeUInt32LE(22, 4);
  buffer.write('WEBP', 8, 'ascii');
  buffer.write('VP8X', 12, 'ascii');
  buffer.writeUInt32LE(10, 16);
  buffer.writeUIntLE(width - 1, 24, 3);
  buffer.writeUIntLE(height - 1, 27, 3);
  return buffer;
}

function product(overrides = {}) {
  const id = overrides.id ?? 'candidate';
  return {
    id,
    title: 'Complete supplement product',
    slug: id,
    description: 'A detailed product description.',
    longDescription: 'A long and useful product description. '.repeat(20),
    price: 29.99,
    images: [
      `https://cdn.shopify.com/s/files/${id}-front.png`,
      `https://cdn.shopify.com/s/files/${id}-back.png`,
      `https://cdn.shopify.com/s/files/${id}-facts.png`,
    ],
    category: 'Vitamins & Minerals',
    categorySlug: 'vitamins',
    tags: ['sale', 'daily'],
    rating: 4.7,
    reviewCount: 120,
    variants: [{ id: `${id}-v1`, title: '60 Count', price: 29.99, available: true }],
    materials: [],
    specs: {},
    shippingInfo: 'Ships within 1-2 business days.',
    returnsInfo: '30-day returns.',
    reviews: [],
    ...overrides,
  };
}

function probe(width = 1600, height = 1600) {
  return {
    ok: true,
    status: 206,
    contentType: 'image/png',
    format: 'png',
    width,
    height,
    pixels: width * height,
    attempts: 1,
  };
}

test('image dimensions are read from PNG, JPEG and WebP headers', () => {
  assert.deepEqual(readImageDimensions(pngHeader(1600, 1200)), {
    format: 'png', width: 1600, height: 1200,
  });
  assert.deepEqual(readImageDimensions(jpegHeader(1280, 960)), {
    format: 'jpeg', width: 1280, height: 960,
  });
  assert.deepEqual(readImageDimensions(webpVp8xHeader(1024, 768)), {
    format: 'webp', width: 1024, height: 768,
  });
});

test('product selection hard gate rejects unavailable products', () => {
  const result = evaluateProduct(
    product({ variants: [{ id: 'v1', title: '60 Count', price: 29.99, available: false }] }),
    probe(),
    0,
  );

  assert.equal(result.eligible, false);
  assert.ok(result.reasons.includes('no_available_variant'));
});

test('product selection prioritizes high-resolution complete products', () => {
  const complete = evaluateProduct(product({ id: 'complete' }), probe(1800, 1800), 0);
  const sparse = evaluateProduct(product({
    id: 'sparse',
    images: ['https://cdn.shopify.com/s/files/sparse.png'],
    longDescription: 'Short.',
    tags: [],
    rating: 0,
    reviewCount: 0,
    shippingInfo: '',
    returnsInfo: '',
  }), probe(500, 500), 1);

  assert.equal(complete.eligible, true);
  assert.equal(sparse.eligible, true);
  assert.ok(complete.score.total > sparse.score.total);
  assert.ok(complete.score.resolution > sparse.score.resolution);
});

test('product selection keeps an equal deterministic quota per category', () => {
  const candidates = [
    evaluateProduct(product({ id: 'vitamins-second' }), probe(1000, 1000), 0),
    evaluateProduct(product({ id: 'vitamins-best' }), probe(1800, 1800), 1),
    evaluateProduct(product({ id: 'vitamins-third' }), probe(700, 700), 2),
    evaluateProduct(product({ id: 'heart-second', category: 'Heart & Blood Sugar', categorySlug: 'heart' }), probe(1000, 1000), 3),
    evaluateProduct(product({ id: 'heart-third', category: 'Heart & Blood Sugar', categorySlug: 'heart' }), probe(700, 700), 4),
    evaluateProduct(product({ id: 'heart-best', category: 'Heart & Blood Sugar', categorySlug: 'heart' }), probe(1800, 1800), 5),
  ];

  const result = selectByCategory(candidates, ['vitamins', 'heart'], 2);

  assert.deepEqual(result.selected.map(({ product: candidate }) => candidate.id), [
    'vitamins-best',
    'vitamins-second',
    'heart-best',
    'heart-second',
  ]);
  assert.deepEqual(result.counts, { vitamins: 2, heart: 2 });
});

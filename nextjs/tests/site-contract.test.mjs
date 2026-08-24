import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const path = (relative) => new URL(relative, root);
const archivePath = (relative) => new URL(`../archive/${relative}`, root);

function parseProducts(sourcePath = path('lib/data/products.ts')) {
  const source = readFileSync(sourcePath, 'utf8');
  const marker = 'export const products: Product[] = ';
  const start = source.indexOf(marker) + marker.length;
  const end = source.indexOf('\n];', start) + 2;
  return JSON.parse(source.slice(start, end));
}

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(entryPath);
    return ['.ts', '.tsx'].includes(extname(entry.name)) ? [entryPath] : [];
  });
}

test('production catalog contains 20 unchanged eligible products per category', () => {
  const products = parseProducts();
  const backupFile = archivePath('products-927-2026-07-22.ts');
  const reportFile = archivePath('product-selection-2026-07-22.json');
  assert.equal(existsSync(backupFile), true);
  assert.equal(existsSync(reportFile), true);

  const backup = parseProducts(backupFile);
  const report = JSON.parse(readFileSync(reportFile, 'utf8'));
  const backupById = new Map(backup.map((product) => [product.id, product]));

  assert.equal(products.length, 120);
  assert.equal(backup.length, 927);
  assert.equal(report.sourceCount, 927);
  assert.equal(report.selectedCount, 120);
  assert.equal(report.products.length, 927);

  const counts = products.reduce((result, product) => {
    result[product.categorySlug] = (result[product.categorySlug] || 0) + 1;
    return result;
  }, {});
  assert.deepEqual(counts, {
    vitamins: 20,
    heart: 20,
    joint: 20,
    fitness: 20,
    digestive: 20,
    greens: 20,
  });
  assert.equal(new Set(products.map((product) => product.id)).size, 120);
  assert.equal(new Set(products.map((product) => product.slug)).size, 120);
  assert.equal(new Set(backup.map((product) => product.id)).size, 927);
  assert.equal(new Set(backup.map((product) => product.slug)).size, 927);

  const selectedReportEntries = report.products.filter((product) => product.selected);
  assert.equal(selectedReportEntries.length, 120);
  for (const product of products) {
    assert.ok(product.variants.some((variant) => variant.available && variant.price > 0));
    assert.deepEqual(product, backupById.get(product.id), `${product.id} was modified`);
    const reportEntry = selectedReportEntries.find((entry) => entry.id === product.id);
    assert.ok(reportEntry, `${product.id} is missing from the selection report`);
    assert.equal(reportEntry.eligible, true);
    assert.equal(reportEntry.probe.ok, true);
    assert.ok(reportEntry.probe.width > 0);
    assert.ok(reportEntry.probe.height > 0);
  }
});

test('sitemap derives 120 product URLs plus ten public routes', () => {
  const source = readFileSync(path('app/sitemap.ts'), 'utf8');
  const routesBlock = source.match(/const PUBLIC_ROUTES = \[([\s\S]*?)\];/)?.[1] ?? '';
  const publicRoutes = routesBlock.match(/'[^']*'/g) ?? [];

  assert.equal(publicRoutes.length, 10);
  assert.match(source, /products\.map/);
  assert.equal(parseProducts().length + publicRoutes.length, 130);
});

test('SEO metadata routes replace public placeholder files', () => {
  assert.equal(existsSync(path('public/sitemap.xml')), false);
  assert.equal(existsSync(path('public/robots.txt')), false);
  assert.equal(existsSync(path('app/sitemap.ts')), true);
  assert.equal(existsSync(path('app/robots.ts')), true);
  assert.equal(existsSync(path('app/icon.svg')), true);
});

test('all application images use next/image and optimization is enabled', () => {
  const files = [
    ...sourceFiles(fileURLToPath(path('app'))),
    ...sourceFiles(fileURLToPath(path('components'))),
  ];
  const nativeImages = files.filter((file) => /<img\b/.test(readFileSync(file, 'utf8')));
  assert.deepEqual(nativeImages, []);

  const config = readFileSync(path('next.config.ts'), 'utf8');
  assert.doesNotMatch(config, /unoptimized\s*:\s*true/);
  assert.match(config, /cdn\.shopify\.com/);
  assert.match(config, /images\.unsplash\.com/);
  assert.match(config, /image\/avif/);
  assert.match(config, /image\/webp/);
  assert.match(config, /outputFileTracingRoot/);

  const homePage = readFileSync(path('app/page.tsx'), 'utf8');
  assert.doesNotMatch(homePage, /photo-1517018205147-078a9d23995b/);
  assert.doesNotMatch(homePage, /photo-1583912267550-d6c2ac3196c0/);

  assert.equal(existsSync(path('components/ui/ResilientImage.tsx')), true);
  for (const relative of [
    'components/product/ProductCard.tsx',
    'components/product/ProductDetailClient.tsx',
    'components/cart/CartDrawer.tsx',
    'app/cart/page.tsx',
    'app/checkout/page.tsx',
  ]) {
    assert.match(readFileSync(path(relative), 'utf8'), /ResilientImage/);
  }
});

test('approved Supplement Index design and truthful storefront copy stay intact', () => {
  const layout = readFileSync(path('app/layout.tsx'), 'utf8');
  const globals = readFileSync(path('app/globals.css'), 'utf8');
  const homepage = readFileSync(path('app/page.tsx'), 'utf8');
  const header = readFileSync(path('components/layout/Header.tsx'), 'utf8');
  const siteConfig = readFileSync(path('config/site.ts'), 'utf8');
  const combinedMarketingCopy = `${homepage}\n${siteConfig}`;

  assert.match(layout, /DM_Sans/);
  assert.match(layout, /Instrument_Serif/);

  for (const color of ['#F4F1E8', '#11261C', '#2454FF', '#D9FF43', '#FF705D']) {
    assert.match(globals, new RegExp(color, 'i'), `${color} is missing from the global palette`);
  }
  assert.doesNotMatch(globals, /\bglass(?:-dark)?\b|glow-cta|noise-overlay/);

  const apiClient = readFileSync(path('lib/api/client.ts'), 'utf8');
  assert.match(homepage, /api\.getProducts/);
  assert.match(apiClient, /API_BASE\s*=\s*['"]\/api['"]/);
  assert.match(apiClient, /\/products/);
  assert.doesNotMatch(combinedMarketingCopy, /GMP|ISO[\s-]?\d+|third-party tested|science-backed/i);
  assert.doesNotMatch(homepage, /testimonial|founder|4\.9\s*\/\s*5|4\.9 out of 5/i);

  for (const category of ['vitamins', 'fitness', 'digestive', 'joint', 'heart', 'greens']) {
    assert.match(header, new RegExp(`/shop\\?cat=${category}`));
  }
  assert.match(header, /href=["'{]\/shop/);

  for (const relative of [
    'app/shop/page.tsx',
    'app/product/[id]/page.tsx',
    'app/cart/page.tsx',
    'app/checkout/page.tsx',
    'app/sitemap.ts',
    'app/robots.ts',
  ]) {
    assert.equal(existsSync(path(relative)), true, `${relative} must remain available`);
  }
});

test('footer payment marks use six real local assets instead of inline approximations', () => {
  const componentPath = path('components/layout/PaymentMarks.tsx');
  assert.equal(existsSync(componentPath), true);

  const paymentMarks = readFileSync(componentPath, 'utf8');
  for (const name of ['visa', 'mastercard', 'american-express', 'discover', 'paypal', 'apple-pay']) {
    assert.equal(existsSync(path(`public/payment-icons/${name}.svg`)), true, `${name}.svg is missing`);
    assert.match(paymentMarks, new RegExp(`/payment-icons/${name}\\.svg`));
  }

  assert.match(paymentMarks, /next\/image/);
  assert.doesNotMatch(paymentMarks, /<svg|dangerouslySetInnerHTML/);
  assert.match(readFileSync(path('components/layout/Footer.tsx'), 'utf8'), /<PaymentMarks\s*\/>/);
});

test('footer uses the compact editorial directory layout', () => {
  const footer = readFileSync(path('components/layout/Footer.tsx'), 'utf8');

  assert.match(footer, /lg:grid-cols-\[0\.95fr_1\.55fr\]/);
  assert.match(footer, /lg:border-r/);
  assert.match(footer, /sm:grid-cols-\[2fr_1fr_1fr\]/);
  assert.match(footer, /lg:py-14/);
  assert.doesNotMatch(footer, /lg:py-20/);
});

test('footer exposes the public Espina Trade business contact details', () => {
  const config = readFileSync(path('config/site.ts'), 'utf8');
  const footer = readFileSync(path('components/layout/Footer.tsx'), 'utf8');

  assert.match(config, /15175 Innovation Dr Suite 330/);
  assert.match(config, /San Diego/);
  assert.match(config, /CA/);
  assert.match(config, /92128/);
  assert.match(config, /ESPINA TRADE LLC/);
  assert.match(footer, /siteConfig\.phone/);
  assert.match(footer, /siteConfig\.address\.street/);
  assert.match(footer, /siteConfig\.address\.city/);
});

test('customers have a passwordless account entry without losing guest checkout', () => {
  const header = readFileSync(path('components/layout/Header.tsx'), 'utf8');
  const account = readFileSync(path('components/auth/AccountForm.tsx'), 'utf8');
  const accountPage = readFileSync(path('app/account/page.tsx'), 'utf8');

  assert.match(header, /href="\/account"/);
  assert.match(header, /Sign in/);
  assert.match(account, /verification code/i);
  assert.match(account, /inputMode="numeric"/);
  assert.match(account, /\/terms/);
  assert.match(account, /\/privacy/);
  assert.doesNotMatch(account, /type="password"/);
  assert.match(accountPage, /AccountForm/);
  assert.match(readFileSync(path('app/checkout/page.tsx'), 'utf8'), /Your cart is empty/);
});

test('policy suite matches the US commerce storefront and avoids unsupported claims', () => {
  const privacy = readFileSync(path('app/privacy/page.tsx'), 'utf8');
  const terms = readFileSync(path('app/terms/page.tsx'), 'utf8');
  const returns = readFileSync(path('app/returns/page.tsx'), 'utf8');
  const refund = readFileSync(path('app/refund/page.tsx'), 'utf8');
  const shipping = readFileSync(path('app/shipping/page.tsx'), 'utf8');
  const disclaimer = readFileSync(path('app/disclaimer/page.tsx'), 'utf8');
  const accessibility = readFileSync(path('app/accessibility/page.tsx'), 'utf8');
  const cookieNotice = readFileSync(path('components/layout/CookieBanner.tsx'), 'utf8');
  const footer = readFileSync(path('components/layout/Footer.tsx'), 'utf8');
  const header = readFileSync(path('components/layout/Header.tsx'), 'utf8');
  const paymentMarks = readFileSync(path('components/layout/PaymentMarks.tsx'), 'utf8');
  const productDetail = readFileSync(path('components/product/ProductDetailClient.tsx'), 'utf8');
  const combined = `${privacy}\n${terms}\n${returns}\n${refund}\n${shipping}`;

  for (const unsupportedClaim of [
    /FedEx/,
    /regular security audits/i,
    /\$5\.99/,
    /free exchanges/i,
    /downloadable software/i,
    /flammable liquids/i,
  ]) {
    assert.doesNotMatch(combined, unsupportedClaim);
  }

  assert.match(privacy, /No advertising or analytics cookies are\s+enabled/);
  assert.match(terms, /orders placed through the Checkout/i);
  assert.match(returns, /30 calendar days/);
  assert.match(refund, /5–10 business days/);
  assert.match(shipping, /United States/);
  assert.match(shipping, /Free standard shipping/);
  assert.match(disclaimer, /not intended to diagnose, treat, cure, or prevent any disease/);
  assert.match(accessibility, /do not claim that every page/);
  assert.match(cookieNotice, /Advertising and analytics cookies are not enabled/);
  assert.match(header, /U\.S\. shipping only/);
  assert.match(paymentMarks, /Secure checkout/);
  assert.match(productDetail, /not independently\s+substantiated by Espina Trade/);

  for (const href of ['/shipping', '/returns', '/privacy', '/terms', '/disclaimer', '/accessibility']) {
    assert.match(footer, new RegExp(`href: "${href}"`));
  }
});

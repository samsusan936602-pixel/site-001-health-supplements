import {
  access,
  mkdir,
  readFile,
  writeFile,
} from 'node:fs/promises';
import { constants as fsConstants } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PRODUCT_MARKER = 'export const products: Product[] = ';
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const JPEG_SOF_MARKERS = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7,
  0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
]);
const CATEGORIES = ['vitamins', 'heart', 'joint', 'fitness', 'digestive', 'greens'];
const CATEGORY_QUOTA = 20;
const MAX_IMAGE_BYTES = 256 * 1024;
const PROBE_CONCURRENCY = 8;
const PROBE_ATTEMPTS = 3;
const PROBE_TIMEOUT_MS = 15_000;

const scriptPath = fileURLToPath(import.meta.url);
const projectRoot = dirname(dirname(scriptPath));
const siteRoot = dirname(projectRoot);
const sourcePath = join(projectRoot, 'lib', 'data', 'products.ts');
const archiveDirectory = join(siteRoot, 'archive');
const backupPath = join(archiveDirectory, 'products-927-2026-07-22.ts');
const reportPath = join(archiveDirectory, 'product-selection-2026-07-22.json');

function positiveNumber(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function nonEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function plainText(value) {
  return String(value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&(?:amp|nbsp|quot|apos|#39);/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseProductsSource(source) {
  const start = source.indexOf(PRODUCT_MARKER);
  if (start === -1) throw new Error('Product array marker was not found.');

  const arrayStart = start + PRODUCT_MARKER.length;
  const arrayEnd = source.indexOf('\n];', arrayStart);
  if (arrayEnd === -1) throw new Error('Product array closing marker was not found.');

  const products = JSON.parse(source.slice(arrayStart, arrayEnd + 2));
  return {
    products,
    prefix: source.slice(0, arrayStart),
    suffix: source.slice(arrayEnd + 2),
  };
}

function readPng(buffer) {
  if (buffer.length < 24 || buffer.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('Truncated PNG header.');
  }
  return {
    format: 'png',
    width: buffer.readUInt32BE(16),
    height: buffer.readUInt32BE(20),
  };
}

function readJpeg(buffer) {
  let offset = 2;
  while (offset + 8 < buffer.length) {
    if (buffer[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    while (buffer[offset] === 0xff) offset += 1;
    const marker = buffer[offset];
    offset += 1;

    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > buffer.length) break;

    const segmentLength = buffer.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buffer.length) break;
    if (JPEG_SOF_MARKERS.has(marker)) {
      if (segmentLength < 7) throw new Error('Invalid JPEG SOF segment.');
      return {
        format: 'jpeg',
        width: buffer.readUInt16BE(offset + 5),
        height: buffer.readUInt16BE(offset + 3),
      };
    }
    offset += segmentLength;
  }
  throw new Error('JPEG dimensions were not found in the probe range.');
}

function readWebp(buffer) {
  if (buffer.length < 30) throw new Error('Truncated WebP header.');
  const chunk = buffer.toString('ascii', 12, 16);

  if (chunk === 'VP8X') {
    return {
      format: 'webp',
      width: buffer.readUIntLE(24, 3) + 1,
      height: buffer.readUIntLE(27, 3) + 1,
    };
  }

  if (chunk === 'VP8L') {
    if (buffer[20] !== 0x2f) throw new Error('Invalid lossless WebP header.');
    const b1 = buffer[21];
    const b2 = buffer[22];
    const b3 = buffer[23];
    const b4 = buffer[24];
    return {
      format: 'webp',
      width: 1 + (((b2 & 0x3f) << 8) | b1),
      height: 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6)),
    };
  }

  if (chunk === 'VP8 ') {
    if (buffer[23] !== 0x9d || buffer[24] !== 0x01 || buffer[25] !== 0x2a) {
      throw new Error('Invalid lossy WebP frame header.');
    }
    return {
      format: 'webp',
      width: buffer.readUInt16LE(26) & 0x3fff,
      height: buffer.readUInt16LE(28) & 0x3fff,
    };
  }

  throw new Error(`Unsupported WebP chunk: ${chunk || 'unknown'}`);
}

export function readImageDimensions(input, contentType = '') {
  const buffer = Buffer.isBuffer(input) ? input : Buffer.from(input);
  let dimensions;

  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(PNG_SIGNATURE)) {
    dimensions = readPng(buffer);
  } else if (buffer.length >= 2 && buffer[0] === 0xff && buffer[1] === 0xd8) {
    dimensions = readJpeg(buffer);
  } else if (
    buffer.length >= 12
    && buffer.toString('ascii', 0, 4) === 'RIFF'
    && buffer.toString('ascii', 8, 12) === 'WEBP'
  ) {
    dimensions = readWebp(buffer);
  } else {
    throw new Error(`Unsupported image format: ${contentType || 'unknown'}`);
  }

  if (!positiveNumber(dimensions.width) || !positiveNumber(dimensions.height)) {
    throw new Error(`Invalid ${dimensions.format} dimensions.`);
  }
  return dimensions;
}

function calculateScore(product, probe) {
  const availableVariants = product.variants.filter(
    (variant) => variant.available && positiveNumber(variant.price),
  );
  const completeVariants = availableVariants.filter(
    (variant) => nonEmpty(variant.id) && nonEmpty(variant.title) && positiveNumber(variant.price),
  );
  const completeVariantRatio = availableVariants.length
    ? completeVariants.length / availableVariants.length
    : 0;
  const minSide = Math.min(probe.width, probe.height);
  const pixels = probe.width * probe.height;
  const hdRank = minSide >= 1200 ? 4 : minSide >= 800 ? 3 : minSide >= 600 ? 2 : minSide >= 400 ? 1 : 0;
  const resolution = hdRank * 25 + Math.min(pixels / (1600 * 1600), 1) * 20;
  const gallery = Math.min(product.images.length, 6) * 5;
  const description = Math.min(plainText(product.longDescription).length, 600) / 20;
  const variants = Math.min(availableVariants.length, 5) * 4 + completeVariantRatio * 5;
  const metadata = (
    Math.min(product.tags.length, 5)
    + (typeof product.rating === 'number' && product.rating > 0 && product.rating <= 5 ? 2 : 0)
    + (Number.isInteger(product.reviewCount) && product.reviewCount > 0 ? 2 : 0)
    + (nonEmpty(product.shippingInfo) ? 2 : 0)
    + (nonEmpty(product.returnsInfo) ? 2 : 0)
  );
  const total = resolution + gallery + description + variants + metadata;

  return {
    resolution: Number(resolution.toFixed(4)),
    gallery: Number(gallery.toFixed(4)),
    description: Number(description.toFixed(4)),
    variants: Number(variants.toFixed(4)),
    metadata: Number(metadata.toFixed(4)),
    total: Number(total.toFixed(4)),
  };
}

export function evaluateProduct(product, probe, originalIndex) {
  const reasons = [];
  if (!nonEmpty(product.id)) reasons.push('missing_id');
  if (!nonEmpty(product.slug)) reasons.push('missing_slug');
  if (!nonEmpty(product.title)) reasons.push('missing_title');
  if (!nonEmpty(product.description)) reasons.push('missing_description');
  if (!positiveNumber(product.price)) reasons.push('invalid_price');

  const variants = Array.isArray(product.variants) ? product.variants : [];
  const availableVariants = variants.filter(
    (variant) => variant?.available === true && positiveNumber(variant.price),
  );
  if (availableVariants.length === 0) reasons.push('no_available_variant');

  const images = Array.isArray(product.images) ? product.images : [];
  const primaryImage = images[0];
  if (!nonEmpty(primaryImage) || !primaryImage.startsWith('https://cdn.shopify.com/s/files/')) {
    reasons.push('no_shopify_image');
  }
  if (!probe?.ok || !positiveNumber(probe.width) || !positiveNumber(probe.height)) {
    reasons.push('image_probe_failed');
  }

  const normalizedProduct = {
    ...product,
    images,
    variants,
    tags: Array.isArray(product.tags) ? product.tags : [],
  };
  const eligible = reasons.length === 0;
  const safeProbe = probe?.ok
    ? { ...probe, pixels: probe.width * probe.height }
    : probe;

  return {
    product: normalizedProduct,
    originalIndex,
    eligible,
    reasons,
    probe: safeProbe,
    score: eligible ? calculateScore(normalizedProduct, safeProbe) : null,
  };
}

function compareEvaluations(left, right) {
  return (
    right.score.total - left.score.total
    || right.probe.pixels - left.probe.pixels
    || right.product.images.length - left.product.images.length
    || left.originalIndex - right.originalIndex
  );
}

export function selectByCategory(evaluations, categories = CATEGORIES, quota = CATEGORY_QUOTA) {
  const selected = [];
  const counts = {};
  const ranked = [];

  for (const category of categories) {
    const candidates = evaluations
      .filter((evaluation) => evaluation.eligible && evaluation.product.categorySlug === category)
      .sort(compareEvaluations)
      .map((evaluation, index) => ({
        ...evaluation,
        categoryRank: index + 1,
        selected: index < quota,
      }));

    if (candidates.length < quota) {
      throw new Error(
        `Category ${category} has ${candidates.length} eligible products; ${quota} are required.`,
      );
    }
    const categorySelected = candidates.slice(0, quota);
    counts[category] = categorySelected.length;
    selected.push(...categorySelected);
    ranked.push(...candidates);
  }

  return { selected, counts, ranked };
}

async function probeImage(url) {
  let lastError;
  for (let attempt = 1; attempt <= PROBE_ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: {
          Accept: 'image/png,image/jpeg,image/webp,*/*',
          Range: `bytes=0-${MAX_IMAGE_BYTES - 1}`,
          'User-Agent': 'VitalisCatalogAudit/1.0',
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
      });
      const contentType = response.headers.get('content-type')?.split(';')[0].trim() ?? '';
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      if (!contentType.startsWith('image/')) throw new Error(`Unexpected content type: ${contentType}`);

      const body = Buffer.from(await response.arrayBuffer()).subarray(0, MAX_IMAGE_BYTES);
      const dimensions = readImageDimensions(body, contentType);
      return {
        ok: true,
        status: response.status,
        contentType,
        ...dimensions,
        pixels: dimensions.width * dimensions.height,
        attempts: attempt,
      };
    } catch (error) {
      lastError = error;
      if (attempt < PROBE_ATTEMPTS) {
        await new Promise((resolveDelay) => setTimeout(resolveDelay, attempt * 300));
      }
    }
  }

  return {
    ok: false,
    attempts: PROBE_ATTEMPTS,
    error: lastError instanceof Error ? lastError.message : String(lastError),
  };
}

async function mapWithConcurrency(items, concurrency, mapper) {
  const results = new Array(items.length);
  let cursor = 0;

  async function worker() {
    while (true) {
      const index = cursor;
      cursor += 1;
      if (index >= items.length) return;
      results[index] = await mapper(items[index], index);
      if ((index + 1) % 50 === 0 || index + 1 === items.length) {
        process.stdout.write(`Probed ${index + 1}/${items.length}\n`);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
  return results;
}

function replaceProductsSource(parsed, products) {
  return `${parsed.prefix}${JSON.stringify(products, null, 2)}${parsed.suffix}`;
}

async function pathExists(path) {
  try {
    await access(path, fsConstants.F_OK);
    return true;
  } catch {
    return false;
  }
}

async function writeVerifiedBackup(source) {
  await mkdir(archiveDirectory, { recursive: true });
  if (await pathExists(backupPath)) {
    const existing = await readFile(backupPath, 'utf8');
    if (existing !== source) {
      throw new Error(`Refusing to overwrite a different backup: ${backupPath}`);
    }
  } else {
    await writeFile(backupPath, source, 'utf8');
  }

  const verified = parseProductsSource(await readFile(backupPath, 'utf8')).products;
  if (verified.length !== 927 || new Set(verified.map(({ id }) => id)).size !== 927) {
    throw new Error('Backup verification failed: expected 927 unique product IDs.');
  }
}

function reportEntry(evaluation, selectionLookup, rankLookup) {
  const ranked = rankLookup.get(evaluation.product.id);
  return {
    id: evaluation.product.id,
    slug: evaluation.product.slug,
    title: evaluation.product.title,
    categorySlug: evaluation.product.categorySlug,
    originalIndex: evaluation.originalIndex,
    eligible: evaluation.eligible,
    reasons: evaluation.reasons,
    probe: evaluation.probe,
    score: evaluation.score,
    categoryRank: ranked?.categoryRank ?? null,
    selected: selectionLookup.has(evaluation.product.id),
  };
}

async function run() {
  const write = process.argv.includes('--write');
  const dryRun = process.argv.includes('--dry-run');
  if (write === dryRun) {
    throw new Error('Use exactly one mode: --dry-run or --write.');
  }

  const source = await readFile(sourcePath, 'utf8');
  const parsed = parseProductsSource(source);
  if (parsed.products.length !== 927) {
    throw new Error(`Expected the pre-selection catalog to contain 927 products, found ${parsed.products.length}.`);
  }

  const idCount = new Set(parsed.products.map(({ id }) => id)).size;
  const slugCount = new Set(parsed.products.map(({ slug }) => slug)).size;
  if (idCount !== 927 || slugCount !== 927) {
    throw new Error(`Source uniqueness failed: ${idCount} IDs and ${slugCount} slugs.`);
  }

  if (write) await writeVerifiedBackup(source);
  process.stdout.write(`Parsed ${parsed.products.length} products.\n`);

  const probes = await mapWithConcurrency(
    parsed.products,
    PROBE_CONCURRENCY,
    (product) => probeImage(product.images?.[0]),
  );
  const evaluations = parsed.products.map((product, index) => (
    evaluateProduct(product, probes[index], index)
  ));
  const selection = selectByCategory(evaluations);
  const selectedByOriginalOrder = [...selection.selected].sort(
    (left, right) => left.originalIndex - right.originalIndex,
  );

  process.stdout.write(`${JSON.stringify(selection.counts)}\n`);
  process.stdout.write(`Selected ${selectedByOriginalOrder.length} products.\n`);

  if (!write) return;

  const selectionLookup = new Set(selection.selected.map(({ product }) => product.id));
  const rankLookup = new Map(selection.ranked.map((evaluation) => [evaluation.product.id, evaluation]));
  const report = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    sourceCount: parsed.products.length,
    selectedCount: selectedByOriginalOrder.length,
    categories: CATEGORIES,
    quotaPerCategory: CATEGORY_QUOTA,
    scoring: {
      resolution: 'hdRank * 25 + min(pixels / 2560000, 1) * 20',
      gallery: 'min(imageCount, 6) * 5',
      description: 'min(plainLongDescriptionLength, 600) / 20',
      variants: 'min(availableVariantCount, 5) * 4 + completeVariantRatio * 5',
      metadata: 'min(tagCount, 5) + rating(2) + reviewCount(2) + shipping(2) + returns(2)',
    },
    categoryCounts: selection.counts,
    products: evaluations.map((evaluation) => reportEntry(
      evaluation,
      selectionLookup,
      rankLookup,
    )),
  };

  await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  const selectedProducts = selectedByOriginalOrder.map(({ product }) => product);
  await writeFile(sourcePath, replaceProductsSource(parsed, selectedProducts), 'utf8');

  const production = parseProductsSource(await readFile(sourcePath, 'utf8')).products;
  if (production.length !== 120) {
    throw new Error(`Production verification failed: expected 120 products, found ${production.length}.`);
  }
  process.stdout.write(`Backup: ${backupPath}\n`);
  process.stdout.write(`Report: ${reportPath}\n`);
  process.stdout.write(`Production: ${sourcePath}\n`);
}

if (process.argv[1] && resolve(process.argv[1]) === resolve(scriptPath)) {
  run().catch((error) => {
    process.stderr.write(`${error instanceof Error ? error.stack : String(error)}\n`);
    process.exitCode = 1;
  });
}

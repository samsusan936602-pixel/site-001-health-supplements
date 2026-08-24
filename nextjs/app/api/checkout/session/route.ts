import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { normalizeCheckoutItems, type CheckoutCartInput } from '@/lib/checkout/catalog';
import { createCheckoutSessionParams } from '@/lib/checkout/session';
import { siteConfig } from '@/config/site';
import { getStripe } from '@/lib/stripe';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  try {
    const { items } = await request.json() as { items?: CheckoutCartInput[] };
    const catalogItems = normalizeCheckoutItems(items ?? []);
    const session = await getStripe().checkout.sessions.create(
      createCheckoutSessionParams(catalogItems, siteConfig.url) as Stripe.Checkout.SessionCreateParams,
    );

    if (!session.client_secret) {
      throw new Error('Stripe did not create an embedded checkout session.');
    }

    return NextResponse.json({ clientSecret: session.client_secret }, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to start checkout.';
    const status = /cart|quantity|catalog/i.test(message) ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

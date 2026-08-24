import Stripe from 'stripe';

const apiVersion = '2026-07-29.dahlia';

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    throw new Error('Stripe is not configured.');
  }

  return new Stripe(secretKey, { apiVersion });
}

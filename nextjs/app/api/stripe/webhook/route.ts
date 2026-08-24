import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { getStripe } from '@/lib/stripe';
import { sendBrevoEmail } from '@/lib/email/brevo';

export const runtime = 'nodejs';

const escapeHtml = (value: string) => value.replace(/[&<>'"]/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
})[character] ?? character);

const formatUsd = (amount: number | null) => new Intl.NumberFormat('en-US', {
  style: 'currency', currency: 'USD',
}).format((amount ?? 0) / 100);

function addressLines(address: Stripe.Address | null | undefined) {
  if (!address) return ['Not provided'];
  return [address.line1, address.line2, [address.city, address.state, address.postal_code].filter(Boolean).join(', '), address.country]
    .filter(Boolean) as string[];
}

async function sendOrderNotification(event: Stripe.Event, session: Stripe.Checkout.Session) {
  const lineItems = await getStripe().checkout.sessions.listLineItems(session.id, { limit: 100 });
  const shipping = session.collected_information?.shipping_details;
  const recipient = 'support@espinatrade.com';
  const rows = lineItems.data.map((line) => `<tr><td>${escapeHtml(line.description ?? 'Item')}</td><td>${line.quantity ?? 0}</td><td>${formatUsd(line.amount_total)}</td></tr>`).join('');
  const shippingAddress = addressLines(shipping?.address).map(escapeHtml).join('<br>');
  const customerEmail = escapeHtml(session.customer_details?.email ?? session.customer_email ?? 'Not provided');
  const customerName = escapeHtml(shipping?.name ?? session.customer_details?.name ?? 'Not provided');

  await sendBrevoEmail({
    senderName: 'Espina Trade Orders',
    to: [{ email: recipient, name: 'Espina Trade Support' }],
    subject: `New paid order ${session.id}`,
    htmlContent: `<h1>New paid order</h1><p><strong>Order:</strong> ${escapeHtml(session.id)}<br><strong>Stripe event:</strong> ${escapeHtml(event.id)}<br><strong>Customer:</strong> ${customerName}<br><strong>Email:</strong> ${customerEmail}<br><strong>Shipping address:</strong><br>${shippingAddress}</p><table><thead><tr><th>Item</th><th>Qty</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table><p><strong>Shipping:</strong> ${escapeHtml(session.shipping_cost?.shipping_rate ? 'Selected in Checkout' : 'Not provided')}<br><strong>Tax:</strong> ${formatUsd(session.total_details?.amount_tax ?? null)}<br><strong>Order total:</strong> ${formatUsd(session.amount_total)}</p>`,
    textContent: `New paid order ${session.id}\nStripe event: ${event.id}\nCustomer: ${customerName}\nEmail: ${customerEmail}\nShipping address: ${addressLines(shipping?.address).join(', ')}\nOrder total: ${formatUsd(session.amount_total)}`,
    tags: ['paid-order'],
  });
}

export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature');
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!signature || !webhookSecret) return NextResponse.json({ error: 'Invalid webhook request.' }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(await request.text(), signature, webhookSecret);
  } catch {
    return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status === 'paid') await sendOrderNotification(event, session);
  }

  return NextResponse.json({ received: true });
}

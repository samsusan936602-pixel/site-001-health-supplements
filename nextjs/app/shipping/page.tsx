import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Shipping Policy", description: "U.S. shipping options for Espina Trade orders." };

export default function ShippingPage() {
  return <LegalPage title="Shipping Policy">
    <section><h2>U.S. Shipping Only</h2><p>Espina Trade ships physical orders only to valid street addresses in the United States. We do not ship internationally, to freight forwarders, or to locations where an item cannot lawfully be delivered.</p></section>
    <section><h2>Processing and Delivery</h2><p>Orders are processed within 1–3 business days, excluding federal holidays. Delivery estimates begin after processing and are estimates, not guarantees.</p><ul><li>Free standard shipping on orders of ${siteConfig.shipping.freeThreshold.toFixed(0)} or more: estimated 3–7 business days.</li><li>Standard shipping: ${siteConfig.shipping.standardRate.toFixed(2)}, estimated 3–7 business days.</li><li>Expedited shipping: ${siteConfig.shipping.expeditedRate.toFixed(2)}, estimated 2–4 business days.</li><li>Overnight shipping: ${siteConfig.shipping.overnightRate.toFixed(2)}, estimated 1–2 business days.</li></ul><p>Available methods, charges, tax, and the final total are displayed by Stripe before you submit payment.</p></section>
    <section><h2>Address Changes and Delivery Issues</h2><p>Contact <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> as soon as possible if an address is incorrect. We cannot guarantee changes once fulfillment begins. Report a missing, damaged, or incorrect shipment within 7 calendar days of the delivery date.</p></section>
  </LegalPage>;
}

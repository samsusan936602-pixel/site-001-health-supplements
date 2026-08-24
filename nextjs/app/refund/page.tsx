import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Refund Policy", description: "Refund timing and cancellation policy for Espina Trade orders." };

export default function RefundPage() {
  return <LegalPage title="Refund Policy">
    <section><h2>Refund Timing</h2><p>Approved refunds are submitted to the original payment method after return inspection. Depending on your financial institution, the credit may take 5–10 business days to appear.</p></section>
    <section><h2>Order Cancellations</h2><p>To request a cancellation, contact <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> immediately with your order number. We can cancel only before fulfillment or shipment begins. If an order has shipped, use the return process after delivery.</p></section>
    <section><h2>Damaged, Defective, or Incorrect Items</h2><p>Contact us within 7 calendar days of delivery with your order number and photos of the issue. If we confirm an error or defect, we will provide the available remedy under applicable law, which may include a replacement or refund.</p></section>
  </LegalPage>;
}

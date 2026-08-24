import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Returns & Refunds", description: "Returns and refund terms for Espina Trade orders." };

export default function ReturnsPage() {
  return <LegalPage title="Returns & Refunds">
    <section><h2>30-Day Return Window</h2><p>Request a return within 30 calendar days of delivery by emailing <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with your order number. Return authorization is required before sending any item.</p></section>
    <section><h2>Eligible Items</h2><p>To protect customer health and safety, supplements must be unused, unopened, sealed, and returned in their original packaging. Opened or used ingestible products, gift cards, and final-sale items are not eligible unless they arrived damaged, defective, or incorrect.</p></section>
    <section><h2>Return Shipping and Refunds</h2><p>Customers are responsible for return shipping unless the item was damaged, defective, or incorrect. After inspection and approval, refunds are issued to the original payment method. Original shipping charges are nonrefundable unless required by law or caused by our error.</p></section>
  </LegalPage>;
}

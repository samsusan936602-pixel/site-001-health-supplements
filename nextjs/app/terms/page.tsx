import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing purchases and use of the Espina Trade website.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <section>
        <h2>1. Agreement and Scope</h2>
        <p>
          These Terms govern access to the Espina Trade website. By using the site, you agree to these
          Terms and our <Link href="/privacy">Privacy Policy</Link>. If you do not agree, do not use
          the site.
        </p>
      </section>
      <section>
        <h2>2. Orders and Payment</h2>
        <p>
          Orders placed through the Checkout are offers to purchase the items shown in your order summary.
          Stripe processes payment securely. We may decline, cancel, or limit an order where required by law,
          an item is unavailable, pricing contains an obvious error, or we reasonably suspect fraud or misuse.
        </p>
        <p>
          Before you submit payment, Stripe displays the applicable currency, shipping choices, taxes, and
          final total. Our <Link href="/shipping">Shipping Policy</Link> and <Link href="/returns">Returns &amp; Refunds</Link>
          policy are part of these Terms.
        </p>
      </section>
      <section>
        <h2>3. Product Listings</h2>
        <p>
          Product names, images, descriptions, variants, prices, ratings, reviews, specifications,
          warnings, and availability indicators are reproduced from retained source listings. They
          may be incomplete, outdated, or changed by the original manufacturer or seller. Espina Trade
          does not independently verify every source statement.
        </p>
        <p>
          Always inspect the current physical label, ingredients, allergen statement, warnings,
          directions, and expiration information before use. Displayed prices and availability are
          reference information. We may correct product information, pricing, or availability before fulfillment.
        </p>
      </section>
      <section>
        <h2>4. Health Information</h2>
        <p>
          Site content is general product information, not medical advice, diagnosis, or treatment.
          The <Link href="/disclaimer">Health &amp; Product Disclaimer</Link> is part of these Terms.
          Consult a qualified healthcare professional before using a supplement, especially if you
          are pregnant or nursing, take medication, have a medical condition, or are preparing for
          surgery.
        </p>
      </section>
      <section>
        <h2>5. Permitted Use</h2>
        <p>You may use the site for lawful, personal, non-commercial purposes. You may not:</p>
        <ul>
          <li>Interfere with the site, its security, or another person&apos;s use.</li>
          <li>Use automated means to extract content in a way that burdens the service or violates law.</li>
          <li>Misrepresent your identity, introduce malicious code, or attempt unauthorized access.</li>
          <li>Use site content to make unlawful, deceptive, or unsubstantiated health claims.</li>
        </ul>
      </section>
      <section>
        <h2>6. Intellectual Property and Source Content</h2>
        <p>
          The Espina Trade name, site design, organization, and original content are owned by Espina Trade or
          used with permission. Product names, marks, images, and source materials remain the property
          of their respective owners. No license is granted except the limited right to use the site
          under these Terms.
        </p>
      </section>
      <section>
        <h2>7. Third-Party Content and Links</h2>
        <p>
          References to manufacturers, sellers, source reviews, or external websites do not imply
          endorsement. Third parties control their own content, products, availability, privacy, and
          terms. Espina Trade is not responsible for a third-party service.
        </p>
      </section>
      <section>
        <h2>8. Disclaimers</h2>
        <p>
          To the extent permitted by law, the site is provided &ldquo;as is&rdquo; and &ldquo;as
          available.&rdquo; Espina Trade does not warrant that source listing information is complete,
          current, error-free, or suitable for your circumstances. Nothing in these Terms excludes a
          warranty or right that cannot lawfully be excluded.
        </p>
      </section>
      <section>
        <h2>9. Limitation of Liability</h2>
        <p>
          To the extent permitted by law, Espina Trade will not be liable for indirect, incidental,
          special, consequential, or punitive damages arising from use of the site or reliance on
          source listing information. This limitation does not apply where liability cannot lawfully
          be limited.
        </p>
      </section>
      <section>
        <h2>10. Governing Law and Severability</h2>
        <p>
          These Terms are governed by the laws of the {siteConfig.legal.governingLaw}, without regard
          to conflict-of-law rules. Applicable consumer protection rights remain unaffected. If a
          provision is unenforceable, the remaining provisions continue in effect.
        </p>
      </section>
      <section>
        <h2>11. Changes and Contact</h2>
        <p>
          We may update these Terms prospectively by posting a revised version and date. Questions can
          be sent to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}

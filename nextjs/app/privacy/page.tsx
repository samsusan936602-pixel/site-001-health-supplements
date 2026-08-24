import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Espina Trade handles communications, technical logs, and browser storage.",
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>1. Scope</h2>
        <p>
          This policy describes how Espina Trade handles personal information on this website. We sell products
          through Checkout and do not offer customer accounts.
        </p>
      </section>
      <section>
        <h2>2. Information We Handle</h2>
        <ul>
          <li><strong>Communications.</strong> If you email us, we receive your email address and the information you choose to include.</li>
          <li><strong>Technical information.</strong> Our hosting and security infrastructure may process standard request data such as IP address, browser type, requested pages, timestamps, and error logs.</li>
          <li><strong>Browser storage.</strong> The site stores a local acknowledgement after you dismiss the browser-storage notice. The shopping cart otherwise remains in the current browser session.</li>
          <li><strong>Orders and payments.</strong> Stripe collects payment details, shipping address, and checkout contact information. We receive the order details needed for fulfillment and support, but do not store full card numbers.</li>
        </ul>
      </section>
      <section>
        <h2>3. How We Use Information</h2>
        <ul>
          <li>Respond to questions and support requests.</li>
          <li>Operate, secure, diagnose, and improve the website.</li>
          <li>Prevent misuse and comply with legal obligations.</li>
          <li>Process, fulfill, support, and refund orders.</li>
          <li>Keep records that are reasonably necessary to resolve a request or protect legal rights.</li>
        </ul>
      </section>
      <section>
        <h2>4. Disclosures and Sale of Information</h2>
        <p>
          We may disclose information to infrastructure providers that help host, secure, or maintain
          the site; to professional advisers; or when required by law. We may also transfer relevant
          records as part of a merger, financing, reorganization, or sale of the business.
        </p>
        <p>
          Espina Trade does not currently sell personal information, share it for cross-context behavioral
          advertising, or use it for targeted advertising. No advertising or analytics cookies are
          enabled in the current build.
        </p>
      </section>
      <section id="browser-storage">
        <h2>5. Cookies and Browser Storage</h2>
        <p>
          The current site uses local browser storage only to remember that you dismissed our storage
          notice. This preference is not used for advertising or analytics. You can remove it through
          your browser settings. Hosting infrastructure may use strictly necessary security or routing
          technologies outside the application code.
        </p>
      </section>
      <section>
        <h2>6. Health-Related Information</h2>
        <p>
          Espina Trade does not provide symptom assessments, health questionnaires, or personalized health
          profiles. Browsing supplement categories can nevertheless reveal interests. We do not use
          those interests to build an advertising profile. Please do not send medical records or other
          sensitive health information by email.
        </p>
      </section>
      <section>
        <h2>7. Retention and Security</h2>
        <p>
          We retain information only as long as reasonably necessary for the purposes above, legal
          obligations, or dispute resolution. Browser storage remains on your device until you clear
          it. We use reasonable safeguards appropriate to the information we handle, but no online
          system can be guaranteed completely secure.
        </p>
      </section>
      <section>
        <h2>8. Your Privacy Choices and Rights</h2>
        <p>
          Depending on where you live and whether a privacy law applies to Espina Trade, you may have the
          right to request access, correction, deletion, or a portable copy of personal information,
          and to appeal a denied request. You may also have rights concerning sale, targeted
          advertising, or certain profiling; Espina Trade does not conduct those activities in the current
          storefront.
        </p>
        <p>
          Send requests to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. We may need
          enough information to verify and process the request. We will not discriminate against you
          for exercising an applicable privacy right.
        </p>
      </section>
      <section>
        <h2>9. Children&apos;s Privacy</h2>
        <p>
          This site is intended for a general adult audience and is not directed to children under 13.
          We do not knowingly collect personal information from children under 13. A parent or guardian
          who believes a child contacted us may request deletion at the address above.
        </p>
      </section>
      <section>
        <h2>10. Changes and Contact</h2>
        <p>
          We will update this page and its date when our practices materially change. Questions can be
          sent to <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </section>
    </LegalPage>
  );
}

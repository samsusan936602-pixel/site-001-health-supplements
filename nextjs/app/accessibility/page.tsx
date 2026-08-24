import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Accessibility",
  description: "Espina Trade accessibility commitment and contact information.",
};

export default function AccessibilityPage() {
  return (
    <LegalPage title="Accessibility">
      <section>
        <h2>Our Commitment</h2>
        <p>
          Espina Trade is working to provide a website that is usable by people with a wide range of
          abilities, devices, and assistive technologies. Accessibility is an ongoing practice, and we
          do not claim that every page or third-party asset is fully conformant.
        </p>
      </section>
      <section>
        <h2>What We Aim to Support</h2>
        <ul>
          <li>Keyboard access and visible focus for interactive controls.</li>
          <li>Semantic headings, landmarks, labels, and meaningful alternative text.</li>
          <li>Readable contrast, responsive layouts, zoom, and reduced-motion preferences.</li>
          <li>Clear form instructions, errors, and status messages.</li>
        </ul>
        <p>We use recognized accessibility guidance, including WCAG, as a reference for ongoing improvements.</p>
      </section>
      <section>
        <h2>Third-Party Content</h2>
        <p>
          Product images, descriptions, and external resources may originate with third parties and
          can present limitations outside our direct control. We still welcome reports about barriers
          in how that content is presented on Espina Trade.
        </p>
      </section>
      <section>
        <h2>Request Assistance or Report a Barrier</h2>
        <p>
          Email <a href={`mailto:${siteConfig.email}?subject=Espina Trade%20accessibility`}>{siteConfig.email}</a>{" "}
          and include the page URL, what you were trying to do, the barrier you encountered, and—if
          comfortable—the browser or assistive technology used. Do not include medical or other
          sensitive information. We will make a reasonable effort to respond and provide the
          information in an alternative way.
        </p>
      </section>
    </LegalPage>
  );
}

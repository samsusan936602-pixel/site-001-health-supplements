import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/LegalPage";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Health & Product Disclaimer",
  description: "Important limits on supplement, health, review, and source listing information.",
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Health & Product Disclaimer">
      <section>
        <h2>General Information Only</h2>
        <p>
          Espina Trade is a comparison catalog. Its content is not medical advice and is not a substitute
          for advice, diagnosis, or treatment from a physician, pharmacist, registered dietitian, or
          other qualified healthcare professional.
        </p>
      </section>
      <section>
        <h2>Dietary Supplement Statement</h2>
        <p>
          Statements about dietary supplements have not been evaluated by the Food and Drug
          Administration. Products are not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </section>
      <section>
        <h2>Check the Current Label</h2>
        <p>
          Product information is reproduced from retained source listings and may not reflect the
          package currently offered by a manufacturer or seller. Espina Trade does not independently
          substantiate every product statement. The physical product label controls for ingredients,
          allergens, dosage, warnings, storage, lot information, and expiration.
        </p>
      </section>
      <section>
        <h2>Use Supplements Carefully</h2>
        <p>
          Consult a qualified healthcare professional before use, particularly if you are pregnant or
          nursing, under 18, take prescription or over-the-counter medication, have allergies or a
          medical condition, or are preparing for surgery. Do not exceed label directions. Stop use
          and seek appropriate medical help if you experience an adverse reaction. In an emergency,
          contact local emergency services.
        </p>
      </section>
      <section>
        <h2>Ratings and Reviews</h2>
        <p>
          Ratings and reviews may be reproduced from source listings. They reflect individual
          experiences, may not be representative, and are not independently verified by Espina Trade.
          Reviews are not medical evidence or a promise of a particular result.
        </p>
      </section>
      <section>
        <h2>Contact</h2>
        <p>
          To report an inaccurate listing or missing safety warning, email{" "}
          <a href={`mailto:${siteConfig.email}?subject=Espina Trade%20listing%20correction`}>{siteConfig.email}</a>{" "}
          with the product name and page URL. Do not include sensitive health information.
        </p>
      </section>
    </LegalPage>
  );
}

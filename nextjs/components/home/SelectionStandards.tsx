import { RevealOnScroll } from "@/components/animations/RevealOnScroll";

const criteria = [
  {
    title: "Useful product images",
    body: "The retained catalog prioritizes products with clear, working source imagery.",
  },
  {
    title: "More complete records",
    body: "Descriptions, variants, materials, specifications, shipping details, and reviews are kept when available.",
  },
  {
    title: "Currently purchasable",
    body: "Every retained product has at least one available variant with a valid price.",
  },
];

export function SelectionStandards() {
  return (
    <section aria-labelledby="standards-heading" className="border-b border-ink">
      <div className="grid lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex min-h-[420px] flex-col justify-between border-b border-ink bg-coral p-5 sm:p-8 lg:border-r lg:border-b-0 lg:p-12">
          <RevealOnScroll>
            <h2 id="standards-heading" className="max-w-lg font-display text-6xl leading-[0.9] sm:text-8xl">
              Why these 120?
            </h2>
          </RevealOnScroll>
          <p className="mt-12 max-w-sm text-sm leading-6">
            The original source catalog was reduced evenly across six categories using image quality, record completeness, and availability.
          </p>
        </div>

        <div className="bg-paper">
          {criteria.map((criterion) => (
            <RevealOnScroll
              key={criterion.title}
              className="grid min-h-36 gap-4 border-b border-ink p-5 last:border-b-0 sm:grid-cols-[0.7fr_1fr] sm:items-center sm:p-8 lg:min-h-[140px] lg:p-10"
            >
              <h3 className="font-body text-xl font-semibold tracking-[-0.035em] sm:text-2xl">
                {criterion.title}
              </h3>
              <p className="max-w-lg text-sm leading-6 text-[var(--muted)]">
                {criterion.body}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

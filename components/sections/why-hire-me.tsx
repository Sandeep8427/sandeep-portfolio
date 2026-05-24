import { SectionHeading } from "@/components/section-heading";

const points = [
  "Shopify specialization",
  "3+ years experience",
  "Performance mindset",
  "Clean scalable code",
  "Problem solving",
  "Business understanding"
];

export function WhyHireMeSection() {
  return (
    <section id="why-hire-me" className="container py-24">
      <SectionHeading eyebrow="Why Hire Me" title="Senior Shopify Engineering That Balances Code and Commerce" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {points.map((point) => (
          <div key={point} className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
            <h3 className="text-base font-medium">{point}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

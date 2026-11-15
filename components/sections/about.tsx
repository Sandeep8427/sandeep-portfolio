import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

export function AboutSection() {
  return (
    <section id="about" className="container section-space">
      <SectionReveal>
        <SectionHeading
          eyebrow="Professional summary"
          title="Shopify depth across storefronts, apps, and APIs"
          description="Four years of hands-on work across production ecommerce projects, from custom themes and reusable sections to full-stack integrations and performance improvements."
        />
        <div className="grid gap-8 border-y border-border py-8 lg:grid-cols-[0.8fr_1.2fr]">
          <p className="text-2xl font-medium leading-snug text-foreground">
            60+ Shopify stores developed, customized, optimized, or maintained.
          </p>
          <ul className="grid gap-4 text-sm leading-6 text-muted-foreground sm:grid-cols-2">
            <li>Custom Shopify themes, sections, metafields, and OS 2.0 architecture.</li>
            <li>Private and public Shopify apps plus third-party integrations.</li>
            <li>React, Next.js, Node.js, REST, and GraphQL ecommerce development.</li>
            <li>Core Web Vitals, technical SEO, responsive UX, and page-speed work.</li>
          </ul>
        </div>
      </SectionReveal>
    </section>
  );
}

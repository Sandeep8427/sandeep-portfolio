import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

export function AboutSection() {
  return (
    <section id="about" className="container py-24">
      <SectionReveal>
        <SectionHeading
          eyebrow="About"
          title="Focused Shopify Engineering, Not Generic Development"
          description="I specialize exclusively in Shopify and help teams transform storefront complexity into scalable, conversion-driven systems."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {[
            "Over 3+ years, I have worked across 3 companies building and scaling Shopify storefronts.",
            "I solve performance bottlenecks, conversion issues, and architecture debt in growing stores.",
            "Deep specialization in Shopify allows faster delivery, better reliability, and measurable business outcomes."
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
              <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}

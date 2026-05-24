import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="container py-24">
      <SectionReveal>
        <SectionHeading
          eyebrow="Experience"
          title="Career Timeline Across 3 Shopify-Focused Teams"
        />
      </SectionReveal>
      <div className="relative mx-auto max-w-4xl space-y-8 border-l border-border pl-8">
        {experiences.map((item, i) => (
          <SectionReveal key={item.company} delay={i * 0.08}>
            <article className="relative rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
              <span className="absolute -left-[2.35rem] top-8 h-3 w-3 rounded-full bg-primary" />
              <h3 className="text-xl font-medium">{item.company}</h3>
              <p className="mt-1 text-sm text-primary">{item.role}</p>
              <p className="text-sm text-muted-foreground">{item.duration}</p>
              <p className="mt-4 text-sm text-muted-foreground">{item.responsibilities}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.achievements}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.tech.map((tech) => (
                  <span key={tech} className="rounded-full border border-border px-3 py-1 text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}

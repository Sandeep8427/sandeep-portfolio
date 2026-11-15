import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="container section-space">
      <SectionReveal>
        <SectionHeading
          eyebrow="Experience"
          title="Production experience across three Shopify teams"
          description="A practical progression from storefront frontend work to themes, apps, APIs, automation, and full-stack ecommerce delivery."
        />
      </SectionReveal>
      <div className="relative mx-auto max-w-4xl space-y-8 border-l border-border pl-8">
        {experiences.map((item, i) => (
          <SectionReveal key={item.company} delay={i * 0.08}>
            <article className="surface-card relative p-6 md:p-8">
              <span className="absolute -left-[2.35rem] top-8 h-3 w-3 rounded-full bg-primary" />
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-semibold">{item.company}</h3>
                    {item.current ? <span className="status-pill px-2.5 py-1">Current</span> : null}
                  </div>
                  <p className="mt-1 text-sm font-medium text-primary">{item.role}</p>
                </div>
                <p className="text-sm text-muted-foreground">{item.duration}</p>
              </div>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-muted-foreground">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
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

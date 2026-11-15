import { BriefcaseBusiness } from "lucide-react";
import { experiences } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="container section-space">
      <SectionHeading eyebrow="04 / Experience" title="Professional Journey" description="A progression from storefront implementation to themes, apps, integrations, automation, and full-stack Shopify delivery." />
      <div className="relative mx-auto max-w-5xl before:absolute before:bottom-4 before:left-[1.15rem] before:top-4 before:w-px before:bg-border md:before:left-1/2">
        {experiences.map((item, index) => <SectionReveal key={item.company} delay={index * 0.07}><article className={`relative mb-8 pl-14 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:pl-0" : "md:ml-auto md:pl-12"}`}>
          <span className={`absolute left-0 top-6 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-background text-primary md:left-auto ${index % 2 === 0 ? "md:-right-[1.15rem]" : "md:-left-[1.15rem]"}`}><BriefcaseBusiness className="h-4 w-4" /></span>
          <div className="surface-card p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-lg font-semibold">{item.company}</h3><p className="mt-1 text-sm text-primary">{item.role}</p></div>{item.current ? <span className="status-pill border-accent/30 text-accent">Current</span> : null}</div><p className="mt-4 font-mono text-[11px] text-muted-foreground">{item.duration}</p><ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">{item.bullets.map((bullet) => <li key={bullet} className="flex gap-3"><span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-primary" /><span>{bullet}</span></li>)}</ul><div className="mt-5 flex flex-wrap gap-1.5">{item.tech.map((tech) => <span key={tech} className="code-pill">{tech}</span>)}</div></div>
        </article></SectionReveal>)}
      </div>
    </section>
  );
}

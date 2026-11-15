import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

export function EducationSection() {
  return (
    <section id="education" className="border-y border-border/60 bg-card/30"><div className="container section-space">
      <SectionHeading eyebrow="05 / Education" title="Built on a strong technical foundation." description="Computer applications training and a consistent academic record behind the production experience." />
      <div className="grid gap-4 lg:grid-cols-3">{education.map((item, index) => <SectionReveal key={item.qualification} delay={index * 0.05}><article className="surface-card h-full p-6"><div className="flex items-start justify-between gap-4"><span className="icon-tile"><GraduationCap className="h-5 w-5" /></span><span className="font-mono text-xs text-primary">{item.year}</span></div><h3 className="mt-6 text-lg font-semibold">{item.qualification}</h3><p className="mt-2 text-sm text-muted-foreground">{item.institution}</p><p className="mt-6 border-t border-border pt-4 font-mono text-xs text-foreground">Score · {item.score}</p></article></SectionReveal>)}</div>
    </div></section>
  );
}

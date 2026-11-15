import { GraduationCap } from "lucide-react";
import { education } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";

export function EducationSection() {
  return (
    <section id="education" className="container section-space">
      <SectionReveal>
        <SectionHeading
          eyebrow="Education"
          title="Academic foundation"
          description="Computer applications training backed by a consistent academic record."
        />
      </SectionReveal>

      <div className="grid gap-4 lg:grid-cols-3">
        {education.map((item, index) => (
          <SectionReveal key={item.qualification} delay={index * 0.05}>
            <article className="surface-card h-full p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="icon-tile">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-primary">{item.year}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{item.qualification}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.institution}</p>
              <p className="mt-4 text-sm font-medium text-foreground">{item.score}</p>
            </article>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}

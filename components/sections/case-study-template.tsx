import { SectionHeading } from "@/components/section-heading";

const phases = ["Problem", "Approach", "Development", "Challenges", "Solution", "Results"];

export function CaseStudyTemplateSection() {
  return (
    <section id="case-study" className="container py-24">
      <SectionHeading
        eyebrow="Case Study Framework"
        title="Reusable Story Structure for Recruiter-Friendly Problem Solving"
      />
      <div className="grid gap-4 md:grid-cols-3">
        {phases.map((phase) => (
          <article key={phase} className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-soft">
            <h3 className="text-base font-medium">{phase}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Placeholder content: replace with concise, quantified, role-specific project details.
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

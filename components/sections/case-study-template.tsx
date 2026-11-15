import { SectionHeading } from "@/components/section-heading";

const phases = [
  {
    title: "Problem",
    description: "What blocked discovery, trust, or conversion for the storefront."
  },
  {
    title: "Approach",
    description: "How the layout, messaging, and merchandising strategy were reframed."
  },
  {
    title: "Development",
    description: "The reusable sections, data model, and theme patterns that support the build."
  },
  {
    title: "Challenges",
    description: "What needed to stay balanced while still improving the shopping experience."
  },
  {
    title: "Solution",
    description: "The specific UX and content changes used to simplify the path to purchase."
  },
  {
    title: "Results",
    description: "The qualitative outcome the case study is designed to communicate."
  }
];

export function CaseStudyTemplateSection() {
  return (
    <section id="case-study" className="container py-24">
      <SectionHeading
        eyebrow="Case Study Framework"
        title="Reusable Story Structure for Each Storefront"
        description="Every case study follows the same clear narrative: problem, strategy, build, and result."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {phases.map((phase) => (
          <article key={phase.title} className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-soft">
            <h3 className="text-base font-medium">{phase.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{phase.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

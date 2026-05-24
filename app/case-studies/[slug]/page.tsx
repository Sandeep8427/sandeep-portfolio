type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

const steps = ["Problem", "Approach", "Development", "Challenges", "Solution", "Results"];

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const title = slug.replaceAll("-", " ");

  return (
    <main className="container py-24">
      <p className="text-xs uppercase tracking-[0.2em] text-primary/80">Case Study</p>
      <h1 className="mt-3 text-4xl font-semibold capitalize">{title}</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Replace this template with real project details and quantified impact for interview storytelling.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {steps.map((step) => (
          <section key={step} className="rounded-2xl border border-border/70 bg-card/70 p-6">
            <h2 className="text-lg font-medium">{step}</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Add concise implementation details, decisions, and measurable results.
            </p>
          </section>
        ))}
      </div>
    </main>
  );
}

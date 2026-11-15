import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { caseStudies } from "@/lib/data";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return caseStudies.map((caseStudy) => ({ slug: caseStudy.slug }));
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((item) => item.slug === slug);

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="container py-24">
      <Link href="/#projects" className="inline-flex items-center text-sm text-muted-foreground transition hover:text-foreground">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to projects
      </Link>

      <p className="mt-8 text-xs uppercase tracking-[0.2em] text-primary/80">{caseStudy.category}</p>
      <h1 className="mt-3 text-4xl font-semibold">{caseStudy.name}</h1>
      <p className="mt-4 max-w-3xl text-muted-foreground">{caseStudy.summary}</p>
      <p className="mt-5 max-w-3xl rounded-xl border border-border bg-card/60 p-4 text-sm leading-6 text-muted-foreground">
        This page presents selected storefront work and the technical context represented by the live experience. It does not claim sole authorship of the full storefront.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <a
          href={caseStudy.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center rounded-full border border-border px-4 py-2 text-sm transition hover:border-primary/60 hover:text-foreground"
        >
          Open live store
          <ExternalLink className="ml-2 h-4 w-4" />
        </a>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <section className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
          <h2 className="text-lg font-medium">Problem</h2>
          <p className="mt-3 text-sm text-muted-foreground">{caseStudy.problem}</p>
        </section>
        <section className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
          <h2 className="text-lg font-medium">Approach</h2>
          <p className="mt-3 text-sm text-muted-foreground">{caseStudy.approach}</p>
        </section>
        <section className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
          <h2 className="text-lg font-medium">Development</h2>
          <p className="mt-3 text-sm text-muted-foreground">{caseStudy.development}</p>
        </section>
        <section className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
          <h2 className="text-lg font-medium">Challenges</h2>
          <p className="mt-3 text-sm text-muted-foreground">{caseStudy.challenges}</p>
        </section>
        <section className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
          <h2 className="text-lg font-medium">Solution</h2>
          <p className="mt-3 text-sm text-muted-foreground">{caseStudy.solution}</p>
        </section>
        <section className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
          <h2 className="text-lg font-medium">Results</h2>
          <p className="mt-3 text-sm text-muted-foreground">{caseStudy.results}</p>
        </section>
      </div>

      <section className="mt-12 rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
        <h2 className="text-lg font-medium">Tech Stack</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {caseStudy.technologies.map((tech) => (
            <span key={tech} className="rounded-full border border-border px-3 py-1 text-xs">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </main>
  );
}

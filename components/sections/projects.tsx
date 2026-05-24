"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projectFilters, projects } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.type === filter)),
    [filter]
  );

  return (
    <section id="projects" className="container py-24">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Shopify Casework Focused on Measurable Outcomes"
        description="Replace placeholder content later with your live projects and quantified impact."
      />
      <div className="mb-6 flex flex-wrap gap-2">
        {projectFilters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full border px-4 py-1.5 text-xs transition ${
              filter === item ? "border-primary text-foreground" : "border-border text-muted-foreground hover:border-primary/60"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="space-y-5">
        {filtered.map((project, index) => (
          <motion.article
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="grid gap-5 rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft md:grid-cols-[280px_1fr]"
          >
            <div className="aspect-video rounded-xl border border-dashed border-border bg-background/40" />
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-primary/75">{project.type}</p>
              <h3 className="mt-2 text-xl font-medium">{project.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground"><strong>Problem:</strong> {project.problem}</p>
              <p className="mt-2 text-sm text-muted-foreground"><strong>Solution:</strong> {project.solution}</p>
              <p className="mt-2 text-sm text-muted-foreground"><strong>Impact:</strong> {project.impact}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-border px-3 py-1 text-xs">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button variant="secondary" asChild>
                  <a href={project.liveUrl}>Live Store <ExternalLink className="ml-2 h-4 w-4" /></a>
                </Button>
                <Button variant="ghost" asChild>
                  <a href={project.githubUrl}>GitHub <Github className="ml-2 h-4 w-4" /></a>
                </Button>
                <Button asChild>
                  <a href={project.caseStudyUrl}>Case Study</a>
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

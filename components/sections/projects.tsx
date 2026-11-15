"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { caseStudies, projectFilters } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");

  const filtered = useMemo(
    () => (filter === "All" ? caseStudies : caseStudies.filter((project) => project.category === filter)),
    [filter]
  );

  return (
    <section id="projects" className="container section-space">
      <SectionHeading
        eyebrow="Selected work"
        title="Selected Shopify storefront work"
        description="A selection of live ecommerce experiences and the technical areas represented in each implementation."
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
      <div className="grid gap-5 lg:grid-cols-2">
        {filtered.map((project, index) => (
          <motion.article
            key={project.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="surface-card group flex h-full flex-col overflow-hidden p-2"
          >
            <div className="relative flex aspect-[16/8] items-end overflow-hidden rounded-xl border border-border bg-gradient-to-br from-primary/15 via-background to-muted/50 p-5">
              <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/75 text-primary transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-primary/75">{project.category}</p>
                <h3 className="mt-2 text-2xl font-semibold">{project.name}</h3>
              </div>
            </div>
            <div className="flex flex-1 flex-col p-4 pb-5">
              <p className="text-sm leading-6 text-muted-foreground">{project.summary}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="rounded-full border border-border px-3 py-1 text-xs">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-3 pt-6">
                <Button variant="ghost" asChild>
                  <a href={project.liveUrl} target="_blank" rel="noreferrer">
                    Live Store <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button asChild>
                  <Link href={`/case-studies/${project.slug}`}>View details</Link>
                </Button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

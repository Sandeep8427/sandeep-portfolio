"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Store } from "lucide-react";
import { caseStudies, projectFilters } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof projectFilters)[number]>("All");
  const filtered = useMemo(() => filter === "All" ? caseStudies : caseStudies.filter((project) => project.category === filter), [filter]);

  return (
    <section id="projects" className="border-y border-border/60 bg-card/30"><div className="container section-space">
      <SectionHeading eyebrow="03 / Work" title="Selected Shopify Work" description="Live storefronts representing category-led merchandising, custom theme work, ecommerce UX, reusable sections, and conversion-minded implementation." />
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap" aria-label="Project filters">{projectFilters.map((item) => <button key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className={`shrink-0 rounded-full border px-4 py-2 text-xs transition ${filter === item ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"}`}>{item}</button>)}</div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{filtered.map((project, index) => <motion.article key={project.slug} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: Math.min(index * 0.04, 0.2) }} className="surface-card group flex h-full flex-col overflow-hidden">
        <div className="relative flex aspect-[16/9] items-end overflow-hidden border-b border-border bg-[radial-gradient(circle_at_75%_20%,rgba(149,191,71,.18),transparent_35%),linear-gradient(145deg,#0d1710,#050806)] p-5"><div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(149,191,71,.18)_1px,transparent_1px),linear-gradient(90deg,rgba(149,191,71,.18)_1px,transparent_1px)] [background-size:28px_28px]" /><Store className="absolute right-5 top-5 h-10 w-10 text-primary/25" strokeWidth={1.2} /><div className="relative"><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-primary">{project.category}</p><h3 className="mt-2 text-2xl font-semibold">{project.name}</h3></div></div>
        <div className="flex flex-1 flex-col p-5"><p className="text-sm leading-6 text-muted-foreground">{project.summary}</p><div className="mt-4 flex flex-wrap gap-1.5">{project.technologies.slice(0, 3).map((tech) => <span key={tech} className="code-pill">{tech}</span>)}</div><div className="mt-auto flex items-center justify-between gap-3 pt-6"><Link href={`/case-studies/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition hover:text-primary">Case study <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></Link><a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition hover:text-primary">Live storefront <ExternalLink className="h-3.5 w-3.5" /></a></div></div>
      </motion.article>)}</div>
      <p className="mt-6 max-w-3xl text-xs leading-5 text-muted-foreground">Selected storefront work is presented as portfolio evidence. Project pages describe the technical areas and implementation patterns represented without claiming sole ownership of each store.</p>
    </div></section>
  );
}

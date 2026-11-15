"use client";

import { AppWindow, Blocks, Braces, Code2, Gauge, Network } from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { capabilityRows, skillHighlights, skills } from "@/lib/data";

const icons = { braces: Braces, blocks: Blocks, network: Network, code: Code2, app: AppWindow, gauge: Gauge };
const allSkills = [...skills.shopify, ...skills.frontend, ...skills.backend, ...skills.performance, ...skills.tools];

export function SkillsSection() {
  return (
    <section id="skills" className="container section-space">
      <SectionHeading eyebrow="02 / Expertise" title="Tools of the Shopify Trade" description="A Shopify-first toolkit backed by production work—not decorative percentages. Capability labels reflect how each area is used in delivery." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {skillHighlights.map((skill, index) => {
          const Icon = icons[skill.icon];
          return <motion.article key={skill.name} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.04 }} className="surface-card p-4 sm:p-5"><span className="icon-tile"><Icon className="h-5 w-5" /></span><h3 className="mt-5 text-sm font-semibold">{skill.name}</h3><p className="mt-1 text-xs leading-5 text-muted-foreground">{skill.detail}</p><p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-primary">{skill.level}</p></motion.article>;
        })}
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.8fr]">
        <div className="surface-card divide-y divide-border">
          {capabilityRows.map((row) => <div key={row.label} className="grid gap-2 p-5 sm:grid-cols-[0.65fr_1fr_auto] sm:items-center"><h3 className="text-sm font-semibold">{row.label}</h3><p className="text-xs leading-5 text-muted-foreground">{row.detail}</p><span className="code-pill w-fit">{row.level}</span></div>)}
        </div>
        <div className="surface-card p-5 sm:p-6"><p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">Stack index</p><div className="mt-5 flex flex-wrap gap-2">{allSkills.map((skill) => <span key={skill} className="rounded-full border border-border bg-background/60 px-3 py-1.5 text-xs text-muted-foreground transition hover:border-primary/50 hover:text-foreground">{skill}</span>)}</div></div>
      </div>
    </section>
  );
}

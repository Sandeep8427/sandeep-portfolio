"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/lib/data";

const groups = [
  { title: "Core Shopify", items: skills.core },
  { title: "Advanced Shopify", items: skills.advanced },
  { title: "Performance", items: skills.performance },
  { title: "Frontend", items: skills.frontend }
];

export function SkillsSection() {
  return (
    <section id="skills" className="container py-24">
      <SectionHeading eyebrow="Skills" title="Deep Shopify Capability Across Architecture, Scale, and Performance" />
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
            className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft"
          >
            <h3 className="text-lg font-medium">{group.title}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-border/80 bg-background/50 px-3 py-1 text-xs text-muted-foreground transition hover:border-primary/70 hover:text-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/section-heading";
import { skills } from "@/lib/data";

const groups = [
  { title: "Shopify", items: skills.shopify },
  { title: "Frontend", items: skills.frontend },
  { title: "Backend & APIs", items: skills.backend },
  { title: "Performance & SEO", items: skills.performance },
  { title: "Tools", items: skills.tools }
];

export function SkillsSection() {
  return (
    <section id="skills" className="container section-space">
      <SectionHeading eyebrow="Technical capability" title="A Shopify-first, full-stack toolkit" description="Skills used across storefront development, app integrations, APIs, performance, and delivery workflows." />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: idx * 0.06 }}
            className={`surface-card p-6 ${idx === 0 ? "lg:col-span-2" : ""}`}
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

"use client";

import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { motion } from "framer-motion";
import { profile, stats } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-10 pt-36 md:pb-16 md:pt-32">
      <div className="hero-grid absolute inset-0 -z-10 opacity-70" />
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid items-end gap-12 lg:grid-cols-[1.25fr_0.75fr]"
        >
          <div>
            <p className="status-pill">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {profile.availability}
            </p>
            <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-primary">{profile.role}</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-6xl lg:text-8xl">
              Building production Shopify experiences that scale.
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">{profile.statement}</p>

            <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 text-primary" /> {profile.location}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="#projects">
                  Selected Work <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="secondary" asChild>
                <a href={profile.resume}>
                  Resume <Download className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" asChild>
                <a href={`mailto:${profile.email}`}>
                  Email me <Mail className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="surface-card p-3">
            <div className="grid grid-cols-2">
              {stats.map((stat) => (
                <div key={stat.label} className="border-b border-r border-border/70 p-5 last:border-b-0 even:border-r-0 lg:p-6">
                  <p className="text-2xl font-semibold tracking-tight text-foreground lg:text-3xl">{stat.value}</p>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

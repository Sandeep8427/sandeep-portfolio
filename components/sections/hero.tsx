"use client";

import { motion } from "framer-motion";
import { ArrowRight, Braces, Code2, Download, MapPin, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile, stats } from "@/lib/data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-36">
      <div className="hero-grid absolute inset-0 -z-10 opacity-80" />
      <div className="container">
        <motion.div initial={false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <p className="status-pill border-primary/20 bg-primary/[0.06] text-primary">
              <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-accent" /></span>
              {profile.availability}
            </p>
            <p className="mt-8 font-mono text-sm text-muted-foreground">Hello, I&apos;m</p>
            <h1 className="gradient-text mt-2 text-5xl font-semibold leading-[0.96] tracking-[-0.055em] sm:text-7xl lg:text-[5.75rem]">Sandeep Singh</h1>
            <p className="mt-5 flex items-center gap-2 font-mono text-base text-primary sm:text-lg"><span className="text-muted-foreground">$</span> shopify-dev.sh<span className="inline-block h-5 w-2 animate-pulse bg-primary/80" aria-hidden="true" /></p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">{profile.statement}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4 text-primary" /> {profile.location}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild><a href="#projects">Explore my work <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
              <Button variant="secondary" asChild><a href={profile.resume}>Resume <Download className="ml-2 h-4 w-4" /></a></Button>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-t border-border pt-6">
              {stats.map((stat) => <div key={stat.label}><p className="text-xl font-semibold text-foreground sm:text-2xl">{stat.value}</p><p className="mt-1 text-[11px] leading-4 text-muted-foreground sm:text-xs">{stat.label}</p></div>)}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-10 -z-10 rounded-full bg-primary/10 blur-3xl" />
            <div className="console-card p-3">
              <div className="flex items-center gap-2 border-b border-border px-3 pb-3 pt-1"><span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /><span className="ml-auto font-mono text-[10px] text-muted-foreground">sandeep@shopify</span></div>
              <div className="relative aspect-square overflow-hidden rounded-xl bg-[radial-gradient(circle_at_50%_38%,rgba(149,191,71,0.18),transparent_34%),linear-gradient(145deg,#0d1710,#050806)]">
                <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(149,191,71,.16)_1px,transparent_1px),linear-gradient(90deg,rgba(149,191,71,.16)_1px,transparent_1px)] [background-size:34px_34px]" />
                <div className="absolute inset-0 flex items-center justify-center"><div className="relative flex h-40 w-40 items-center justify-center rounded-[2.5rem] border border-primary/30 bg-primary/[0.08] shadow-[0_0_80px_rgba(149,191,71,.15)]"><ShoppingBag className="h-20 w-20 text-primary" strokeWidth={1.35} /><span className="absolute -right-5 -top-5 icon-tile"><Braces className="h-5 w-5" /></span><span className="absolute -bottom-4 -left-6 icon-tile text-accent"><Code2 className="h-5 w-5" /></span></div></div>
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-border bg-background/80 p-4 backdrop-blur"><div className="flex items-center justify-between gap-3"><div><p className="font-mono text-xs text-primary">Shopify Engineer</p><p className="mt-1 text-xs text-muted-foreground">Themes · Apps · APIs · Performance</p></div><span className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent shadow-[0_0_14px_rgba(0,199,129,.8)]" /></div></div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { ArrowRight, Download, Mail } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!textRef.current) return;
    gsap.fromTo(
      textRef.current.querySelectorAll("[data-reveal]"),
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.08, duration: 0.75, ease: "power3.out", delay: 0.12 }
    );
  }, []);

  return (
    <section className="relative overflow-hidden pt-24 md:pt-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_10%,rgba(46,144,250,0.24),transparent_36%),radial-gradient(circle_at_88%_18%,rgba(16,185,129,0.22),transparent_34%),linear-gradient(to_bottom,rgba(255,255,255,0.02),transparent_45%)]" />
      <div className="container max-w-[1400px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="grid gap-8 rounded-3xl border border-border/60 bg-card/65 p-8 shadow-premium backdrop-blur md:grid-cols-[1.15fr_0.85fr] md:p-12"
        >
          <div ref={textRef}>
            <p data-reveal className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-[11px] uppercase tracking-[0.25em] text-primary/90">
              {profile.experience}
            </p>
            <h1 data-reveal className="mt-5 text-4xl font-semibold leading-[1.02] md:text-6xl lg:text-7xl">{profile.name}</h1>
            <p data-reveal className="mt-4 text-lg text-foreground/90 md:text-2xl">{profile.role}</p>
            <p data-reveal className="mt-6 max-w-2xl text-muted-foreground">{profile.statement}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="#projects">
                  View Projects <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="secondary" asChild>
                <a href="/resume.pdf">
                  Download Resume <Download className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="#contact">
                  Contact Me <Mail className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="relative flex min-h-[320px] items-end overflow-hidden rounded-2xl border border-border/60 bg-background/35 p-6">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-24 -left-10 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="relative z-10 w-full space-y-4">
              <p className="text-xs uppercase tracking-[0.22em] text-primary/80">Shopify Specialist</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-border/70 bg-card/70 p-4">
                  <p className="text-2xl font-semibold">3+</p>
                  <p className="text-xs text-muted-foreground">Years in Shopify</p>
                </div>
                <div className="rounded-xl border border-border/70 bg-card/70 p-4">
                  <p className="text-2xl font-semibold">3</p>
                  <p className="text-xs text-muted-foreground">Companies</p>
                </div>
                <div className="rounded-xl border border-border/70 bg-card/70 p-4">
                  <p className="text-2xl font-semibold">OS 2.0</p>
                  <p className="text-xs text-muted-foreground">Theme Architecture</p>
                </div>
                <div className="rounded-xl border border-border/70 bg-card/70 p-4">
                  <p className="text-2xl font-semibold">Plus</p>
                  <p className="text-xs text-muted-foreground">Checkout & Scale</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

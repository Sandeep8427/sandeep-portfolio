"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Journey" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 font-mono text-sm font-semibold tracking-[0.06em]" aria-label="Sandeep Singh home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 text-xs font-bold text-primary">SS</span>
          <span className="hidden sm:inline">sandeep.dev</span>
        </a>
        <nav className="hidden items-center gap-6 text-xs text-muted-foreground lg:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-primary">{link.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="secondary" asChild className="hidden sm:inline-flex">
            <a href={profile.resume}>Resume <Download className="ml-2 h-4 w-4" /></a>
          </Button>
          <button type="button" className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen((current) => !current)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open ? (
        <nav id="mobile-navigation" className="container grid gap-1 border-t border-border/70 py-3 lg:hidden" aria-label="Mobile navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm text-muted-foreground transition hover:bg-card hover:text-primary">{link.label}</a>
          ))}
          <a href={profile.resume} className="mt-1 rounded-lg px-3 py-3 text-sm text-primary sm:hidden">Download resume</a>
        </nav>
      ) : null}
    </header>
  );
}

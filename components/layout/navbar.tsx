import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" }
];

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-3 text-sm font-semibold tracking-[0.12em]">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">SS</span>
          <span className="hidden sm:inline">SANDEEP SINGH</span>
        </a>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>
        <Button variant="secondary" asChild>
          <a href={profile.resume}>
            Resume <Download className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
      <nav className="container flex gap-5 overflow-x-auto border-t border-border/50 py-2 text-xs text-muted-foreground md:hidden">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="shrink-0 transition hover:text-foreground">
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8"><div className="container flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row"><p>&copy; {new Date().getFullYear()} Sandeep Singh</p><p className="font-mono text-primary/80">Shopify Developer · Themes · Apps · APIs</p><a href={`mailto:${profile.email}`} className="transition hover:text-primary">{profile.email}</a></div></footer>
  );
}

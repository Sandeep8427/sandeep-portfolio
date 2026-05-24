import { Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ContactSection() {
  return (
    <section id="contact" className="container py-24">
      <div className="rounded-2xl border border-border/70 bg-card/70 p-8 text-center shadow-premium">
        <p className="text-xs uppercase tracking-[0.24em] text-primary/75">Contact</p>
        <h2 className="mt-3 text-3xl font-semibold">Let&apos;s build better Shopify experiences.</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Recruiter-friendly and engineering-focused collaboration for Shopify storefront growth.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href="mailto:hello@sandeepsingh.dev"><Mail className="mr-2 h-4 w-4" /> Email</a>
          </Button>
          <Button variant="secondary" asChild>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
            </a>
          </Button>
          <Button variant="ghost" asChild>
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <Github className="mr-2 h-4 w-4" /> GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

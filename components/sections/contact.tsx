import { Download, Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/data";

export function ContactSection() {
  return (
    <section id="contact" className="container section-space">
      <div className="surface-card relative overflow-hidden p-8 text-center md:p-14">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
        <p className="text-xs uppercase tracking-[0.24em] text-primary">Open to opportunities</p>
        <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight md:text-5xl">
          Looking for a Shopify developer who can work across themes, apps, and APIs?
        </h2>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-muted-foreground">
          I&apos;m interested in Shopify developer and ecommerce engineering roles where production quality, maintainability, and storefront performance matter.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button asChild>
            <a href={`mailto:${profile.email}`}><Mail className="mr-2 h-4 w-4" /> {profile.email}</a>
          </Button>
          <Button variant="secondary" asChild>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin className="mr-2 h-4 w-4" /> LinkedIn
            </a>
          </Button>
          <Button variant="ghost" asChild>
            <a href={profile.github} target="_blank" rel="noreferrer">
              <Github className="mr-2 h-4 w-4" /> GitHub
            </a>
          </Button>
          <Button variant="ghost" asChild>
            <a href={profile.resume}><Download className="mr-2 h-4 w-4" /> Resume</a>
          </Button>
        </div>
      </div>
    </section>
  );
}

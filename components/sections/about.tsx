import { Blocks, Gauge, PanelsTopLeft, Unplug } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SectionReveal } from "@/components/motion/section-reveal";
import { profile } from "@/lib/data";

const capabilities = [
  { icon: PanelsTopLeft, title: "Theme systems", text: "Modular Liquid architecture, OS 2.0 sections, metafields, and reusable components." },
  { icon: Blocks, title: "Custom commerce", text: "Shopify apps and React experiences designed around real business workflows." },
  { icon: Unplug, title: "API integrations", text: "REST, GraphQL, third-party services, Shopify Functions, and automation." },
  { icon: Gauge, title: "Store performance", text: "Core Web Vitals, technical SEO, responsive UX, and production reliability." }
];

export function AboutSection() {
  return (
    <section id="about" className="border-y border-border/60 bg-card/30"><div className="container section-space">
      <SectionReveal><SectionHeading eyebrow="01 / About" title="Commerce thinking, expressed in code." description="I work at the intersection of product, storefront UX, and Shopify engineering—turning business requirements into dependable ecommerce systems." /></SectionReveal>
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <SectionReveal><div className="grid gap-4 sm:grid-cols-2">{capabilities.map(({ icon: Icon, title, text }) => <article key={title} className="surface-card p-5"><span className="icon-tile"><Icon className="h-5 w-5" /></span><h3 className="mt-5 text-base font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></article>)}</div></SectionReveal>
        <SectionReveal delay={0.08}><div className="console-card h-full"><div className="flex items-center gap-2 border-b border-border px-5 py-4"><span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" /><span className="ml-3 font-mono text-xs text-muted-foreground">professional-summary.ts</span></div><div className="space-y-4 p-5 font-mono text-xs leading-6 sm:p-7 sm:text-sm">
          <p><span className="text-accent">const</span> <span className="text-primary">developer</span> = &#123;</p><p className="pl-4"><span className="text-muted-foreground">name:</span> <span className="text-[#f6c453]">&quot;{profile.name}&quot;</span>,</p><p className="pl-4"><span className="text-muted-foreground">experience:</span> <span className="text-[#f6c453]">&quot;4 years&quot;</span>,</p><p className="pl-4"><span className="text-muted-foreground">productionStores:</span> <span className="text-[#22d3ee]">60+</span>,</p><p className="pl-4"><span className="text-muted-foreground">focus:</span> [<span className="text-[#f6c453]">&quot;themes&quot;</span>, <span className="text-[#f6c453]">&quot;apps&quot;</span>, <span className="text-[#f6c453]">&quot;APIs&quot;</span>],</p><p className="pl-4"><span className="text-muted-foreground">principle:</span> <span className="text-[#f6c453]">&quot;build for the next release&quot;</span></p><p>&#125;;</p><p className="border-t border-border pt-4 text-muted-foreground"><span className="text-primary">//</span> Available for Shopify developer opportunities.</p>
        </div></div></SectionReveal>
      </div>
    </div></section>
  );
}

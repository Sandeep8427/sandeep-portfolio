"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { faqs } from "@/lib/data";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section id="faq" className="container section-space">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <SectionHeading eyebrow="06 / FAQ" title="Quick Answers" description="The practical details recruiters and Shopify teams usually want to know first." />
        <div className="divide-y divide-border border-y border-border">{faqs.map((item, index) => { const isOpen = openIndex === index; const panelId = `faq-panel-${index}`; return <div key={item.question}><h3><button type="button" className="flex w-full items-center justify-between gap-6 py-5 text-left text-sm font-semibold sm:text-base" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenIndex(isOpen ? -1 : index)}><span>{item.question}</span><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border text-primary">{isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}</span></button></h3>{isOpen ? <div id={panelId} className="pb-5 pr-12 text-sm leading-7 text-muted-foreground">{item.answer}</div> : null}</div>; })}</div>
      </div>
    </section>
  );
}

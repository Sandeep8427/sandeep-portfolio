import { SectionHeading } from "@/components/section-heading";

const testimonials = [
  {
    name: "Hiring Manager",
    text: "Sandeep consistently delivered reliable Shopify implementations with strong performance outcomes.",
    role: "Ecommerce Lead"
  },
  {
    name: "Product Owner",
    text: "He translated business constraints into scalable Shopify architecture without overengineering.",
    role: "Product Team"
  },
  {
    name: "Tech Lead",
    text: "Strong debugging, clean Liquid structure, and high ownership across production releases.",
    role: "Engineering"
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="container py-24">
      <SectionHeading eyebrow="Testimonials" title="What Teams Say" />
      <div className="grid gap-4 md:grid-cols-3">
        {testimonials.map((item) => (
          <figure key={item.name} className="rounded-2xl border border-border/70 bg-card/70 p-6 shadow-soft">
            <blockquote className="text-sm text-muted-foreground">"{item.text}"</blockquote>
            <figcaption className="mt-4 text-sm">
              <p className="font-medium">{item.name}</p>
              <p className="text-muted-foreground">{item.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

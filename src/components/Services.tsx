import { services } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";

export function Services() {
  return (
    <section id="services" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Services"
          title="Website, web app, ecommerce, design, and applied AI work."
          description="Clear offers for teams that need a website, a web app, an ecommerce flow, product design, a mobile-ready experience, or applied AI delivery."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <article
              key={service.id}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-lg font-medium text-foreground">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {service.summary}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

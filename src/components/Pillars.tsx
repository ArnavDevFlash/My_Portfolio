import { Boxes, BrainCircuit, Compass } from "lucide-react";
import { pillars } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const icons = {
  backend: Boxes,
  ai: BrainCircuit,
  product: Compass,
} as const;

export function Pillars() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Core pillars"
          title="Three ways I create leverage."
          description="Backend scale, applied AI, and product judgment — used together so systems ship and get adopted."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = icons[pillar.id];
            return (
              <article
                key={pillar.id}
                className="rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-card-hover"
              >
                <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={18} />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-foreground">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{pillar.summary}</p>
                <ul className="mt-5 space-y-2">
                  {pillar.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-border pt-2 text-sm text-foreground"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { architectures } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { SectionHeading } from "@/components/SectionHeading";

export function Architecture() {
  const [activeId, setActiveId] = useState(architectures[0]?.id ?? "");
  const active =
    architectures.find((diagram) => diagram.id === activeId) ?? architectures[0];

  if (!active) return null;

  return (
    <section id="architecture" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Architecture"
          title="Animated system designs behind the work."
          description="Switch between the core flows: ingestion, applied AI, healthcare real-time delivery, and FinTech verification."
        />

        <div className="mb-6 flex flex-wrap gap-2">
          {architectures.map((diagram) => {
            const selected = diagram.id === active.id;
            return (
              <button
                key={diagram.id}
                type="button"
                onClick={() => setActiveId(diagram.id)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted hover:text-foreground"
                }`}
              >
                {diagram.title}
              </button>
            );
          })}
        </div>

        <ArchitectureDiagram diagram={active} />
      </div>
    </section>
  );
}

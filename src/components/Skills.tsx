"use client";

import { useMemo, useState } from "react";
import { skillCategories } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const filters = [
  { id: "all", label: "All" },
  ...skillCategories.map((category) => ({
    id: category.id,
    label: category.label,
  })),
];

export function Skills() {
  const [active, setActive] = useState("all");

  const visible = useMemo(() => {
    if (active === "all") return skillCategories;
    return skillCategories.filter((category) => category.id === active);
  }, [active]);

  return (
    <section id="skills" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Skills"
          title="Technical and product stack."
          description="Filter by the kind of work: backends, cloud, applied AI, or product craft."
        />

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const selected = active === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActive(filter.id)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors ${
                  selected
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-card text-muted hover:text-foreground"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((category) => (
            <article
              key={category.id}
              className="rounded-2xl border border-border bg-card p-6"
            >
              <h3 className="text-sm font-medium text-foreground">
                {category.label}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border px-2.5 py-1 text-xs text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

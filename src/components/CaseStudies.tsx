"use client";

import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { architectures, caseStudies, type CaseStudy } from "@/data/portfolio";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { SectionHeading } from "@/components/SectionHeading";

export function CaseStudies() {
  const [active, setActive] = useState<CaseStudy | null>(null);
  const titleId = useId();
  const activeDiagram = active
    ? architectures.find((diagram) => diagram.id === active.id)
    : undefined;

  useEffect(() => {
    if (!active) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [active]);

  return (
    <section id="case-studies" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="04"
          eyebrow="Case studies"
          title="Selected work with measurable outcomes."
          description="Open a study for the problem, architecture, stack, and impact."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {caseStudies.map((study, index) => (
            <article
              key={study.id}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-card-hover"
            >
              <button
                type="button"
                onClick={() => setActive(study)}
                className="group w-full text-left"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">
                    0{index + 1} · {study.domain}
                  </p>
                  <ArrowUpRight
                    size={16}
                    className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  />
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                  {study.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{study.company}</p>
                <p className="mt-4 text-sm leading-6 text-muted">{study.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {study.impact.slice(0, 2).map((item) => (
                    <span
                      key={item.label}
                      className="rounded-full border border-border px-2.5 py-1 text-xs text-foreground"
                    >
                      {item.value} {item.label}
                    </span>
                  ))}
                </div>
              </button>
              {study.links.length > 0 ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {study.links.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-foreground transition-colors hover:bg-background"
                    >
                      {link.label}
                      <ArrowUpRight size={12} />
                    </a>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      {active ? (
        <div className="fixed inset-0 z-[60] flex justify-end">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close case study"
            onClick={() => setActive(null)}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-border bg-background shadow-2xl"
          >
            <div className="sticky top-0 flex items-start justify-between gap-4 border-b border-border bg-background/90 px-6 py-5 backdrop-blur">
              <div>
                <p className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">
                  {active.domain}
                </p>
                <h3
                  id={titleId}
                  className="mt-2 text-2xl font-semibold tracking-tight text-foreground"
                >
                  {active.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{active.company}</p>
                {active.links.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {active.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-foreground transition-colors hover:bg-card"
                      >
                        {link.label}
                        <ArrowUpRight size={12} />
                      </a>
                    ))}
                  </div>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-muted hover:text-foreground"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="space-y-8 px-6 py-6">
              <section>
                <h4 className="text-sm font-medium text-foreground">Problem</h4>
                <p className="mt-2 text-sm leading-7 text-muted">{active.problem}</p>
              </section>
              <section>
                <h4 className="text-sm font-medium text-foreground">
                  Architecture / Approach
                </h4>
                {activeDiagram ? (
                  <div className="mt-3">
                    <ArchitectureDiagram diagram={activeDiagram} />
                  </div>
                ) : null}
                <ul className="mt-3 space-y-3">
                  {active.approach.map((item) => (
                    <li
                      key={item}
                      className="border-l border-border pl-4 text-sm leading-7 text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
              <section>
                <h4 className="text-sm font-medium text-foreground">Stack</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {active.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border bg-card px-2.5 py-1 text-xs text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
              <section>
                <h4 className="text-sm font-medium text-foreground">Impact</h4>
                <dl className="mt-3 grid gap-3 sm:grid-cols-3">
                  {active.impact.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-border bg-card p-4"
                    >
                      <dt className="text-xs text-muted">{item.label}</dt>
                      <dd className="mt-2 text-lg font-semibold text-foreground">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>
          </aside>
        </div>
      ) : null}
    </section>
  );
}

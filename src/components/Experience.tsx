import { ArrowUpRight } from "lucide-react";
import { experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Experience"
          title="A decade of shipping across product and engineering."
        />
        <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8">
          {experience.map((role) => (
            <li key={`${role.company}-${role.dates}`} className="relative">
              <span className="absolute top-2 -left-[31px] h-2.5 w-2.5 rounded-full border border-background bg-accent sm:-left-[39px]" />
              <article className="rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {role.company}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{role.title}</p>
                    <p className="mt-1 text-sm text-subtle">{role.location}</p>
                    {role.links.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {role.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-foreground transition-colors hover:bg-card-hover"
                          >
                            {link.label}
                            <ArrowUpRight size={12} />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                  <p className="font-mono text-xs tracking-wide text-subtle">
                    {role.dates}
                  </p>
                </div>
                <ul className="mt-4 space-y-2">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="text-sm leading-6 text-muted">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

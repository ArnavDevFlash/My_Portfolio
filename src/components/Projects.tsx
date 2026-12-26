import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="05"
          eyebrow="Projects"
          title="Client products and platforms I shipped on."
          description="Public product and client sites for the named apps behind this work."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-card-hover"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-xs tracking-[0.16em] text-subtle uppercase">
                  {project.company}
                </p>
                <ArrowUpRight
                  size={16}
                  className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                {project.name}
              </h3>
              <p className="mt-2 text-sm text-muted">{project.client}</p>
              <p className="mt-4 text-sm leading-6 text-muted">{project.summary}</p>
              <p className="mt-5 text-sm font-medium text-accent">
                Visit project
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

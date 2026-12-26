import { ArrowRight, MapPin } from "lucide-react";
import { metrics, site } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-fade pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-16 sm:px-8 sm:pb-24 sm:pt-24">
        <div className="inline-flex max-w-full items-start gap-2 rounded-2xl border border-border bg-card px-3 py-2 text-xs leading-5 text-muted sm:items-center sm:rounded-full sm:text-sm">
          <span className="relative mt-1.5 flex h-2 w-2 shrink-0 sm:mt-0">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span>{site.availability}</span>
        </div>

        <h1 className="mt-8 max-w-4xl text-4xl font-semibold tracking-tight text-foreground sm:text-6xl sm:leading-[1.05]">
          {site.headline}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
          {site.subheadline}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href="#case-studies"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            View Case Studies
            <ArrowRight size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-card-hover"
          >
            Get in Touch
          </a>
        </div>

        <p className="mt-6 inline-flex items-center gap-2 text-sm text-subtle">
          <MapPin size={14} />
          Based in {site.location}
        </p>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
          {metrics.map((metric) => (
            <div key={metric.label} className="bg-card px-5 py-5">
              <dt className="text-sm text-muted">{metric.label}</dt>
              <dd className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

import { education, site } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="about" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="01"
          eyebrow="About"
          title="Engineering depth with product ownership."
        />
        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
          <p className="max-w-3xl text-base leading-8 text-muted sm:text-lg">
            {site.about}
          </p>
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="font-mono text-xs tracking-[0.18em] text-subtle uppercase">
              Education
            </p>
            <ul className="mt-4 space-y-4">
              {education.map((item) => (
                <li key={item.school}>
                  <p className="text-sm font-medium text-foreground">{item.school}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

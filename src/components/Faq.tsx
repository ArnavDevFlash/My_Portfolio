import { faqs } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";

export function Faq() {
  return (
    <section id="faq" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="09"
          eyebrow="FAQ"
          title="Answers about website, web app, ecommerce, and AI work."
          description="Short answers about website design, web apps, ecommerce, mobile-ready delivery, and applied AI work."
        />
        <div className="grid gap-3">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="rounded-2xl border border-border bg-card p-5"
            >
              <summary className="cursor-pointer text-base font-medium text-foreground">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

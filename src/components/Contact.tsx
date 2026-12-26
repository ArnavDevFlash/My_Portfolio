"use client";

import { Check, Copy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { site } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(site.email);
      } else {
        throw new Error("Clipboard API unavailable");
      }
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = site.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title={site.contactCta}
        />

        <div className="grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={copyEmail}
            className="flex items-center justify-between rounded-2xl border border-border bg-card p-5 text-left transition-colors hover:bg-card-hover"
          >
            <span className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <Mail size={16} />
              </span>
              <span>
                <span className="block text-xs text-subtle">Email</span>
                <span className="mt-1 block text-sm font-medium text-foreground">
                  {site.email}
                </span>
              </span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? "Copied" : "Copy"}
            </span>
          </button>

          <a
            href={`tel:${site.phone.replace(/\s+/g, "")}`}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 transition-colors hover:bg-card-hover"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
              <Phone size={16} />
            </span>
            <span>
              <span className="block text-xs text-subtle">Phone</span>
              <span className="mt-1 block text-sm font-medium text-foreground">
                {site.phone}
              </span>
            </span>
          </a>
        </div>

        <p className="mt-6 text-sm leading-6 text-muted">{site.contactNote}</p>
      </div>
    </section>
  );
}

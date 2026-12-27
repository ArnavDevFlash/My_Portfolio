"use client";

import { Send } from "lucide-react";
import { useActionState } from "react";
import {
  sendContactMessage,
  type ContactState,
} from "@/app/actions/contact";
import { site } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const initialState: ContactState = {
  ok: false,
  message: "",
};

const fieldClassName =
  "mt-2 w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground outline-none transition-colors placeholder:text-subtle focus:border-accent";

export function Contact() {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    initialState,
  );

  return (
    <section id="contact" className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <SectionHeading
          index="10"
          eyebrow="Contact"
          title={site.contactCta}
        />

        <form
          action={formAction}
          className="rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <p className="text-sm leading-6 text-muted">
            Share a few details and the note will land in my inbox.
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-muted">
              Name
              <input
                className={fieldClassName}
                type="text"
                name="name"
                autoComplete="name"
                required
                maxLength={80}
                placeholder="Your name"
              />
              {state.fieldErrors?.name ? (
                <span className="mt-1.5 block text-xs text-red-400">
                  {state.fieldErrors.name}
                </span>
              ) : null}
            </label>

            <label className="block text-sm text-muted">
              Email
              <input
                className={fieldClassName}
                type="email"
                name="email"
                autoComplete="email"
                required
                maxLength={120}
                placeholder="you@company.com"
              />
              {state.fieldErrors?.email ? (
                <span className="mt-1.5 block text-xs text-red-400">
                  {state.fieldErrors.email}
                </span>
              ) : null}
            </label>

            <label className="block text-sm text-muted">
              Company
              <input
                className={fieldClassName}
                type="text"
                name="company"
                autoComplete="organization"
                maxLength={80}
                placeholder="Optional"
              />
            </label>

            <label className="block text-sm text-muted">
              Phone
              <input
                className={fieldClassName}
                type="tel"
                name="phone"
                autoComplete="tel"
                maxLength={30}
                placeholder="Optional"
              />
            </label>
          </div>

          <label className="mt-4 block text-sm text-muted">
            Message
            <textarea
              className={`${fieldClassName} min-h-32 resize-y`}
              name="message"
              required
              maxLength={2000}
              placeholder="What are you trying to build or fix?"
            />
            {state.fieldErrors?.message ? (
              <span className="mt-1.5 block text-xs text-red-400">
                {state.fieldErrors.message}
              </span>
            ) : null}
          </label>

          <div className="hidden" aria-hidden="true">
            <label>
              Company website
              <input
                type="text"
                name="company_website"
                tabIndex={-1}
                autoComplete="off"
              />
            </label>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={pending}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Sending..." : "Send message"}
              <Send size={15} />
            </button>

            {state.message ? (
              <p
                className={`text-sm ${state.ok ? "text-accent" : "text-red-400"}`}
                aria-live="polite"
              >
                {state.message}
              </p>
            ) : null}
          </div>
        </form>

        <p className="mt-6 text-sm leading-6 text-muted">{site.contactNote}</p>
      </div>
    </section>
  );
}

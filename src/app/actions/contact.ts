"use server";

import { headers } from "next/headers";
import { site } from "@/data/portfolio";
import {
  readContactFields,
  validateContactFields,
  type ContactFieldErrors,
} from "@/lib/contact";

export type ContactState = {
  ok: boolean;
  message: string;
  fieldErrors?: ContactFieldErrors;
};

const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const attempts = new Map<string, number[]>();

function tooManyAttempts(key: string) {
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter(
    (timestamp) => now - timestamp < WINDOW_MS,
  );

  if (recent.length >= MAX_ATTEMPTS) {
    attempts.set(key, recent);
    return true;
  }

  recent.push(now);
  attempts.set(key, recent);
  return false;
}

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const fields = readContactFields(formData);

  if (fields.honey) {
    return {
      ok: true,
      message: "Thanks. Your message is on its way.",
    };
  }

  const fieldErrors = validateContactFields(fields);
  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      message: "Check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const headerStore = await headers();
  const ip =
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    "unknown";

  if (tooManyAttempts(ip)) {
    return {
      ok: false,
      message: "Too many messages from this network. Try again in a few minutes.",
    };
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: "https://arnab-guha.vercel.app",
        Referer: "https://arnab-guha.vercel.app/",
      },
      body: JSON.stringify({
        name: fields.name,
        email: fields.email,
        company: fields.company || "Not provided",
        phone: fields.phone || "Not provided",
        message: fields.message,
        _subject: `Portfolio inquiry from ${fields.name}`,
        _replyto: fields.email,
        _template: "table",
        _captcha: "false",
      }),
    });

    const payload = (await response.json().catch(() => null)) as
      | { success?: string | boolean; message?: string }
      | null;

    const succeeded =
      response.ok &&
      (payload?.success === true || payload?.success === "true");

    if (!succeeded) {
      const needsActivation = payload?.message
        ?.toLowerCase()
        .includes("activation");

      return {
        ok: false,
        message: needsActivation
          ? "The inbox still needs a one-time confirmation. Please email arit765@gmail.com directly for now."
          : "The message could not be sent. Email me directly at arit765@gmail.com.",
      };
    }

    return {
      ok: true,
      message: "Thanks. Your message was sent, and I will reply by email.",
    };
  } catch {
    return {
      ok: false,
      message:
        "The message could not be sent. Email me directly at arit765@gmail.com.",
    };
  }
}

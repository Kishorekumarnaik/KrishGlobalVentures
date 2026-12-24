import { INBOX } from "../data/site";

/**
 * Forms are relayed to the KGV inbox by FormSubmit (https://formsubmit.co).
 * The very first submission makes FormSubmit email an activation link to INBOX;
 * once that link is clicked every later submission is delivered automatically.
 */
const ENDPOINT = `https://formsubmit.co/ajax/${INBOX}`;

/** FormSubmit's combined attachment limit. */
export const MAX_FILE_BYTES = 10 * 1024 * 1024;

export type Submission = {
  subject: string;
  /** Label → value. Include an `email` key so replies go straight to the sender. */
  fields: Record<string, string>;
  file?: File | null;
  /** Hidden honeypot value. Only bots fill this in. */
  trap?: string;
};

export async function sendToInbox({ subject, fields, file, trap = "" }: Submission): Promise<void> {
  const payload: Record<string, string> = {
    ...fields,
    _subject: subject,
    _template: "table",
    _url: window.location.href,
    _honey: trap,
  };

  const headers: Record<string, string> = { Accept: "application/json" };
  let body: BodyInit;

  if (file) {
    // Attachments need multipart; the browser sets the boundary header itself.
    const form = new FormData();
    Object.entries(payload).forEach(([key, value]) => form.append(key, value));
    form.append("attachment", file, file.name);
    body = form;
  } else {
    headers["Content-Type"] = "application/json";
    body = JSON.stringify(payload);
  }

  const abort = new AbortController();
  const timer = window.setTimeout(() => abort.abort(), file ? 60_000 : 20_000);

  try {
    const response = await fetch(ENDPOINT, { method: "POST", headers, body, signal: abort.signal });
    const result = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
    if (!response.ok || String(result?.success) !== "true") {
      throw new Error(result?.message || `Delivery failed (${response.status})`);
    }
  } finally {
    window.clearTimeout(timer);
  }
}

/** The same submission as a pre-filled email, used when the relay can't be reached. */
export function mailtoLink({ subject, fields }: Submission): string {
  const body = Object.entries(fields)
    .filter(([, value]) => value)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");
  return `mailto:${INBOX}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** Keeps the sending animation on screen long enough to read, even on a fast connection. */
export const atLeast = async <T,>(promise: Promise<T>, ms: number): Promise<T> => {
  const [result] = await Promise.allSettled([promise, new Promise((resolve) => setTimeout(resolve, ms))]);
  if (result.status === "rejected") throw result.reason;
  return result.value;
};

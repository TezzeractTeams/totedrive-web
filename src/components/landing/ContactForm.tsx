"use client";

import { useState, type FormEvent } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { CONTACT_EMAIL } from "@/lib/contact";

// Contact form. There is no server yet, so sending opens the visitor's email app with the
// message filled in, addressed to CONTACT_EMAIL (src/lib/contact.ts).

const TOPICS = ["General question", "Pricing and billing", "Technical support", "Security", "Something else"];

const FIELD =
  "block w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base font-light text-white placeholder:text-white/35 outline-none transition-colors focus:border-transparent focus:bg-white/[0.06]";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const topic = String(data.get("topic") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const subject = `${topic}: message from ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="flex min-h-[360px] flex-col items-center justify-center text-center">
        <h3 className="tz-heading text-2xl sm:text-3xl">Almost there</h3>
        <p className="mx-auto mt-3 max-w-sm text-base font-light text-white/65">
          Your email app should have opened with your message ready to send. If it didn&apos;t, write to
          us at{" "}
          <a className="text-[#B6E6FA] underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="mt-6 cursor-pointer text-sm font-medium text-white/70 transition-colors hover:text-white"
        >
          Write another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 text-left">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-normal text-white/80">
          Name
          <span className="tz-field-edge relative block">
            <input name="name" type="text" required autoComplete="name" placeholder="Your name" className={FIELD} />
          </span>
        </label>
        <label className="grid gap-2 text-sm font-normal text-white/80">
          Email
          <span className="tz-field-edge relative block">
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
              className={FIELD}
            />
          </span>
        </label>
      </div>

      <label className="grid gap-2 text-sm font-normal text-white/80">
        Topic
        <span className="tz-field-edge relative block">
          <select
            name="topic"
            defaultValue={TOPICS[0]}
            className={`${FIELD} cursor-pointer appearance-none pr-12`}
          >
            {TOPICS.map((t) => (
              <option key={t} value={t} className="bg-[#111111] text-white">
                {t}
              </option>
            ))}
          </select>
          {/* Custom chevron so it sits exactly 12px from the right edge. */}
          <IconChevronDown
            aria-hidden
            className="pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/70"
            stroke={1.5}
          />
        </span>
      </label>

      <label className="grid gap-2 text-sm font-normal text-white/80">
        Message
        <span className="tz-field-edge relative block">
          <textarea
            name="message"
            required
            rows={6}
            placeholder="How can we help?"
            className={`${FIELD} resize-y`}
          />
        </span>
      </label>

      <div className="flex justify-start sm:justify-end">
        <TezzeractButton type="submit">Send message</TezzeractButton>
      </div>
    </form>
  );
}

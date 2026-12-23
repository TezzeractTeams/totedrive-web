"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { IconChevronDown } from "@tabler/icons-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { CONTACT_EMAIL } from "@/lib/contact";
import { AreaField, Field, FIELD } from "@/components/landing/FloatingField";

// Contact form. There is no server yet, so sending opens the visitor's email app with the
// message filled in, addressed to CONTACT_EMAIL (src/lib/contact.ts).

// Shown inside the field until a topic is picked, then it slides up as the label.
const TOPIC_LABEL = "Contacting for";
const TOPICS = ["General question", "Pricing and billing", "Technical support", "Security", "Something else"];

// The topic picker: a custom list that looks like the navigation menus (blurred dark panel, rounded
// rows), instead of the browser's own select list. A hidden input carries the value into the form.
function TopicSelect({
  value,
  onChange,
  invalid,
}: {
  value: string;
  onChange: (v: string) => void;
  invalid: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLSpanElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  function openList() {
    setActive(Math.max(0, TOPICS.indexOf(value)));
    setOpen(true);
  }
  function pick(t: string) {
    onChange(t);
    setOpen(false);
    button.current?.focus();
  }
  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      setOpen(false);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!open) return openList();
      setActive((i) => (i + (e.key === "ArrowDown" ? 1 : TOPICS.length - 1)) % TOPICS.length);
    } else if ((e.key === "Enter" || e.key === " ") && open) {
      e.preventDefault();
      pick(TOPICS[active]);
    }
  }

  return (
    <span ref={root} className="tz-field-edge relative block" onKeyDown={onKeyDown}>
      <input type="hidden" name="topic" value={value} />
      <button
        ref={button}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="topic-list"
        aria-describedby={invalid ? "topic-error" : undefined}
        aria-invalid={invalid}
        onClick={() => (open ? setOpen(false) : openList())}
        className={`${FIELD} cursor-pointer pr-12 text-left ${invalid ? "border-red-400/70" : ""}`}
      >
        {value}
      </button>
      <span
        id="topic-label"
        className={`pointer-events-none absolute left-4 origin-left font-light transition-all duration-300 ease-out peer-focus:text-[#5BC4F5] ${
          value ? "top-3.5 text-xs text-white/60" : "top-1/2 -translate-y-1/2 text-base text-white/45"
        }`}
      >
        {TOPIC_LABEL}
      </span>
      <IconChevronDown
        aria-hidden
        className={`pointer-events-none absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-white/70 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        stroke={1.5}
      />
      <ul
        id="topic-list"
        role="listbox"
        className={`absolute inset-x-0 top-full z-20 mt-2 space-y-1.5 rounded-[15px] border border-white/10 bg-[rgba(17,17,17,0.72)] p-2 shadow-[0_16px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-2xl backdrop-saturate-150 transition-all duration-200 ${
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
        }`}
      >
        {TOPICS.map((t, i) => (
          <li
            key={t}
            role="option"
            aria-selected={t === value}
            onPointerEnter={() => setActive(i)}
            onClick={() => pick(t)}
            className={`flex min-h-11 cursor-pointer items-center rounded-xl px-3 py-1.5 text-[15px] font-light transition-colors ${
              i === active ? "bg-white/[0.07]" : ""
            } ${t === value ? "text-[#B6E6FA]" : "text-white"}`}
          >
            {t}
          </li>
        ))}
      </ul>
    </span>
  );
}

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState("");
  const [topicMissing, setTopicMissing] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!topic) {
      setTopicMissing(true);
      e.currentTarget.querySelector<HTMLButtonElement>("[role=combobox]")?.focus();
      return;
    }
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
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
        <Field name="name" label="Name" autoComplete="name" />
        <Field name="email" label="Email" type="email" autoComplete="email" />
      </div>

      <div>
        <TopicSelect
          value={topic}
          invalid={topicMissing}
          onChange={(v) => {
            setTopic(v);
            setTopicMissing(false);
          }}
        />
        {topicMissing && (
          <p id="topic-error" role="alert" className="mt-2 text-sm font-light text-red-300">
            Choose what you&apos;re contacting us about before sending.
          </p>
        )}
      </div>

      <AreaField name="message" label="How can we help?" rows={6} />

      <div className="flex justify-start sm:justify-end">
        <TezzeractButton type="submit">Send message</TezzeractButton>
      </div>
    </form>
  );
}

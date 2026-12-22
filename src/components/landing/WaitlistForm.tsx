"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";

// Waitlist form for the /waitlist page: first name, last name and email, saved to the Brevo list
// through /api/waitlist.

// Floating labels: the label sits inside the field and slides up when the field is focused or has
// text. The empty placeholder (" ") is what lets CSS tell an empty field from a filled one. The field
// gets a blue gradient edge on focus (see .tz-field-edge in globals.css), and turns red after the
// visitor leaves it with a bad value.
const FIELD =
  "peer h-14 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 pb-1 pt-5 text-base font-light text-white placeholder:text-transparent outline-none transition-[border-color,background-color] duration-500 ease-out hover:border-white/25 focus:border-transparent focus:bg-white/[0.07] user-invalid:border-red-400/70";

const LABEL =
  "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left text-base font-light text-white/45 transition-all duration-300 ease-out peer-focus:top-3.5 peer-focus:text-xs peer-focus:text-[#5BC4F5] peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-white/60";

function Field({
  name,
  label,
  type = "text",
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
}) {
  return (
    <div className="tz-field-edge relative">
      <input id={name} name={name} type={type} required autoComplete={autoComplete} placeholder=" " className={FIELD} />
      <label htmlFor={name} className={LABEL}>
        {label}
      </label>
    </div>
  );
}

export default function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          firstName: data.get("firstName"),
          lastName: data.get("lastName"),
          email: data.get("email"),
          website: data.get("website"),
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "done") {
    return (
      <div role="status" className="flex flex-col items-center py-6 text-center">
        <span className="flex size-12 items-center justify-center rounded-full bg-[#00A9EE]/15 text-[#00A9EE]">
          <Check aria-hidden className="size-6" />
        </span>
        <h2 className="tz-heading mt-5 text-2xl sm:text-3xl">You&apos;re on the list</h2>
        <p className="mx-auto mt-3 max-w-sm text-base font-light text-white/65">
          Thanks for joining. We&apos;ll email you as soon as ToteDrive opens up.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 text-left">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field name="firstName" label="First name" autoComplete="given-name" />
        <Field name="lastName" label="Last name" autoComplete="family-name" />
      </div>
      <Field name="email" label="Email" type="email" autoComplete="email" />
      {/* Honeypot: hidden from people, filled in by bots. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {error && (
        <p role="alert" className="text-sm text-red-400">
          {error}
        </p>
      )}
      <TezzeractButton type="submit" disabled={status === "sending"} className="mt-1 w-full">
        {status === "sending" ? "Joining…" : "Join the waitlist"}
      </TezzeractButton>
      <p className="text-center text-xs font-light text-white/45">
        We&apos;ll only use your details to tell you when ToteDrive is ready. No spam.
      </p>
    </form>
  );
}

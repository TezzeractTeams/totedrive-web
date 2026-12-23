"use client";

import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { Field } from "@/components/landing/FloatingField";

// Waitlist form for the /waitlist page: first name, last name and email, saved to the Brevo list
// through /api/waitlist.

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
      <p className="text-center text-xs font-light text-white/45">
        We&apos;ll only use your details to tell you when ToteDrive is ready. No spam.
      </p>
      <TezzeractButton
        type="submit"
        disabled={status === "sending"}
        className="mx-auto mt-1 h-9 max-h-9 px-4 py-2 text-base font-normal tracking-[-0.03em] before:rounded-[inherit]"
        style={{ borderRadius: 15 }}
      >
        {status === "sending" ? "Joining…" : "Join the waitlist"}
      </TezzeractButton>
    </form>
  );
}

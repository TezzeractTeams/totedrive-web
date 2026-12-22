import { NextResponse } from "next/server";

// Adds a person to the Brevo waitlist. The API key stays on the server (BREVO_API_KEY) and is never
// sent to the browser. BREVO_LIST_ID is the numeric id of the waitlist list in Brevo. Brevo's
// built-in contact attributes FIRSTNAME and LASTNAME hold the two names.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (value: unknown) => (typeof value === "string" ? value.trim().slice(0, 100) : "");

export async function POST(req: Request) {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  if (!apiKey || !Number.isInteger(listId)) {
    console.error("Waitlist: BREVO_API_KEY or BREVO_LIST_ID is not set");
    return NextResponse.json({ error: "The waitlist is not available right now." }, { status: 500 });
  }

  let body: { email?: unknown; firstName?: unknown; lastName?: unknown; name?: unknown; website?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Hidden honeypot field: real visitors leave it empty, bots fill it in.
  if (body.website) return NextResponse.json({ ok: true });

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  // The pop-up on other pages still sends a single "name"; it counts as the first name.
  const firstName = clean(body.firstName) || clean(body.name);
  const lastName = clean(body.lastName);
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  const attributes = {
    ...(firstName ? { FIRSTNAME: firstName } : {}),
    ...(lastName ? { LASTNAME: lastName } : {}),
  };

  const res = await fetch("https://api.brevo.com/v3/contacts", {
    method: "POST",
    headers: { "api-key": apiKey, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      email,
      ...(Object.keys(attributes).length ? { attributes } : {}),
      listIds: [listId],
      updateEnabled: true, // already on the list is not an error
    }),
  });

  if (!res.ok) {
    console.error("Waitlist: Brevo responded", res.status, await res.text());
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

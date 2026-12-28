// The people shown on the Company page.
// Names are from tezzeract.com; roles as given by the team.
// Photos go in public/images/team/ as portrait (2:3) head-and-shoulders images, e.g.
// photo: "/images/team/jane.webp". Remove the background (transparent PNG or WebP) so the card's
// blue spotlight shows behind the person.

export interface TeamMember {
  name: string;
  role: string;
  /** One short, personal line, shown when the card is hovered or focused. */
  line: string;
  photo?: string;
}

/** Shown for anyone without a line. The lines below are DRAFTS written for the team: each person
 *  should approve or rewrite their own before launch. */
const PLACEHOLDER_LINE = "One line about what they care about, in their own words.";

// Order on the Company page: Shanilka, Wehan, Nipun, then the rest, with Nataly last.
const PEOPLE: { name: string; role: string; photo: string; line?: string }[] = [
  { name: "Shanilka Rajapaksha", role: "Founder", photo: "/images/team/shanilka.webp", line: "You should only pay for what you actually keep." },
  { name: "Wehan Himsara", role: "Head of Engineering", photo: "/images/team/wehan.webp", line: "The best engineering is the kind you never have to think about." },
  { name: "Nipun Koshalya", role: "Head of Product", photo: "/images/team/nipun.webp", line: "If it needs a manual, we have not finished designing it." },
  { name: "Oneli Kumarasinghe", role: "Onboarding & Technical Support", photo: "/images/team/oneli.webp", line: "No question is too small. Ask, and we will sort it out." },
  { name: "Sakith Seneviratne", role: "Integrations & DevOps", photo: "/images/team/sakith.webp", line: "Your tools should talk to each other, so you do not have to." },
  { name: "Nataly Undugodage", role: "People & Operations", photo: "/images/team/nataly.webp", line: "Good work starts when nobody is hunting for a file." },
];

export const TEAM: TeamMember[] = PEOPLE.map((person) => ({
  ...person,
  line: person.line ?? PLACEHOLDER_LINE,
}));

/** "Jane Doe" → "JD"; shown on testimonials and client pills until a photo is added. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]!.toUpperCase())
    .join("");

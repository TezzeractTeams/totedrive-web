import Image from "next/image";

// The "Join the people on the waitlist" pill above the form.
//
// WAITLIST_COUNT is hidden for now. Once there is a real number of people on the list (Brevo shows
// it), set it here, for example "250+", and the pill reads "Join 250+ people on the waitlist".
const WAITLIST_COUNT: string | null = null;

const AVATARS = ["/images/waitlist/person-1.webp", "/images/waitlist/person-2.webp", "/images/waitlist/person-3.webp"];

export default function WaitlistProof() {
  return (
    <div className="mx-auto mb-6 flex w-fit max-w-full items-center gap-3">
      <span aria-hidden className="flex -space-x-2">
        {AVATARS.map((src) => (
          <Image
            key={src}
            src={src}
            alt=""
            width={28}
            height={28}
            className="size-7 rounded-full object-cover grayscale ring-2 ring-[#04204f]"
          />
        ))}
      </span>
      <p className="text-left text-base font-light text-white/75">
        {WAITLIST_COUNT ? (
          <>
            Join <span className="font-medium text-white">{WAITLIST_COUNT}</span> people on the waitlist
          </>
        ) : (
          "Join the people on the waitlist"
        )}
      </p>
    </div>
  );
}

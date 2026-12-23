// The floating-label fields used on the waitlist and contact forms. The label sits inside the field
// and slides up when the field is focused or has text; the empty placeholder (" ") is what lets CSS
// tell an empty field from a filled one. The field gets a blue gradient edge on focus (see
// .tz-field-edge in globals.css) and turns red after the visitor leaves it with a bad value.

export const FIELD =
  "peer h-14 w-full rounded-xl border border-white/10 bg-[#050d1b]/70 px-4 pb-1 pt-5 text-base font-light text-white placeholder:text-transparent outline-none transition-[border-color,background-color] shadow-[inset_0_1px_0_rgba(255,255,255,0.04),inset_0_2px_10px_rgba(0,0,0,0.35)] duration-500 ease-out hover:border-white/25 focus:border-transparent focus:bg-[#081426]/80 user-invalid:border-red-400/70";

const LABEL_MOVED =
  "peer-focus:top-3.5 peer-focus:text-xs peer-focus:text-[#5BC4F5] peer-[:not(:placeholder-shown)]:top-3.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-white/60";

export const LABEL = `pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left text-base font-light text-white/45 transition-all duration-300 ease-out ${LABEL_MOVED}`;

const AREA_LABEL = `pointer-events-none absolute left-4 top-[1.15rem] origin-left text-base font-light text-white/45 transition-all duration-300 ease-out ${LABEL_MOVED}`;

export function Field({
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

export function AreaField({ name, label, rows = 5 }: { name: string; label: string; rows?: number }) {
  return (
    <div className="tz-field-edge relative">
      <textarea
        id={name}
        name={name}
        required
        rows={rows}
        placeholder=" "
        className={`${FIELD} block h-auto min-h-32 resize-y pb-3 pt-7`}
      />
      <label htmlFor={name} className={AREA_LABEL}>
        {label}
      </label>
    </div>
  );
}

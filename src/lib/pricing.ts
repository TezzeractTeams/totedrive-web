// ToteDrive's price list: the monthly bill in US dollars at each storage size. Between two sizes the
// price rises in a straight line (not steps, not log). Decimal units: 1 TB is 1,000 GB.
// One price for all storage: no access levels, no free allowance, no minimum charge, no tax, no fees.
// Plain module (not "use client") so server-rendered pages can calculate with it too.
export const PRICE_POINTS = [
  { gb: 0, price: 0 },
  { gb: 1, price: 0.0149 },
  { gb: 10, price: 0.149 },
  { gb: 100, price: 1.49 },
  { gb: 1000, price: 9.99 },
  { gb: 2000, price: 14.99 },
  { gb: 10000, price: 79.99 },
] as const;

/** Price of one GB a month for the first 100 GB. */
export const BASE_RATE = PRICE_POINTS[1].price;

/** Rate per GB above 10 TB. No price was set past 10 TB, so band D's rate simply continues
 *  ($65 over 8,000 GB). If the business sets a different rule, change it here. */
export const RATE_ABOVE_10TB = 0.008125;

/** Monthly bill in US dollars for `gb` stored, at full precision. Empty, negative or non-numeric
 *  input gives 0, never NaN. */
export function monthlyPrice(gb: number): number {
  if (!Number.isFinite(gb) || gb <= 0) return 0;
  for (let i = 1; i < PRICE_POINTS.length; i++) {
    const from = PRICE_POINTS[i - 1];
    const to = PRICE_POINTS[i];
    if (gb <= to.gb) return from.price + ((to.price - from.price) * (gb - from.gb)) / (to.gb - from.gb);
  }
  const last = PRICE_POINTS[PRICE_POINTS.length - 1];
  return last.price + (gb - last.gb) * RATE_ABOVE_10TB;
}

/** Rounds to a number of decimal places, half up. The small nudge stops float noise (39.365 held as
 *  39.36499…) from rounding the wrong way. */
function roundHalfUp(value: number, places: number) {
  const f = 10 ** places;
  return Math.round(value * f + 1e-9) / f;
}

/** Money for display: two decimals, half up ("0.75"). */
export function formatPrice(price: number) {
  return roundHalfUp(price, 2).toFixed(2);
}

/** What a size works out at: per GB (4 decimals) below 1 TB, per TB (2 decimals) from there up. */
export function formatRate(gb: number) {
  if (!Number.isFinite(gb) || gb <= 0) return "$0.0000 / GB";
  const perGb = monthlyPrice(gb) / gb;
  return gb >= 1000 ? `$${roundHalfUp(perGb * 1000, 2).toFixed(2)} / TB` : `$${roundHalfUp(perGb, 4).toFixed(4)} / GB`;
}

/** "250 GB" under 1,000 GB, "1.5 TB" from there up ("2 TB", not "2.0 TB"). */
export function formatGb(gb: number) {
  return gb >= 1000 ? `${(gb / 1000).toFixed(gb % 1000 === 0 ? 0 : 1)} TB` : `${gb} GB`;
}

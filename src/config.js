/* ════════════════════════════════════════════════════════════════════════
 *  FEATURE FLAGS
 *  ────────────────────────────────────────────────────────────────────────
 *  Flip `stats` to false to hide the statistics band instantly — nothing
 *  else changes. To delete it for good: remove this flag, delete
 *  src/components/StatsBand.jsx, and remove its <StatsBand/> line + import
 *  in src/App.jsx. Zero residue.
 * ═══════════════════════════════════════════════════════════════════════ */
export const FEATURES = {
  stats: true,
};

/* ════════════════════════════════════════════════════════════════════════
 *  STATISTICS  (researched, citable — sources noted per figure)
 *  ────────────────────────────────────────────────────────────────────────
 *  Edit the numbers/labels here. `value` is the target the counter animates
 *  to; `decimals` controls count-up precision; `prefix`/`suffix` wrap it.
 *  Keep these honest — the app's whole pitch is "never inflated."
 * ═══════════════════════════════════════════════════════════════════════ */
export const STATS = [
  {
    // DataReportal / GWI 2024: typical user spends 2h23m (143 min) per day
    // on social media. https://datareportal.com/reports/digital-2024-deep-dive-the-time-we-spend-on-social-media
    value: 143,
    suffix: ' min',
    label: 'on social media every day, for the average user',
  },
  {
    // Reviews.org 2023 survey: Americans check their phones 144x/day.
    // https://www.reviews.org/mobile/cell-phone-addiction/
    value: 144,
    suffix: '×',
    label: 'a day the average person reaches for their phone',
  },
  {
    // Break runs fully on-device — no account, nothing transmitted.
    value: 0,
    label: 'accounts, trackers, or data sent off your phone',
  },
  {
    // It intervenes the moment you open a blocked feed.
    value: 60,
    prefix: '< ',
    suffix: ' sec',
    label: 'from install to your first calm pause',
  },
];

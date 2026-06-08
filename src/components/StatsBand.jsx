import { FEATURES, STATS } from '../config';
import useCountUp from '../hooks/useCountUp';
import Reveal from './motion/Reveal';

/* ── Animated statistics band (sits directly below the hero) ──
 * Self-contained and flag-gated: renders nothing when FEATURES.stats is
 * false. Numbers count up from zero as the band scrolls into view. All
 * figures + sources live in src/config.js.
 */
function Stat({ stat, index }) {
  const { value, decimals = 0, prefix = '', suffix = '', label } = stat;
  const [ref, display] = useCountUp(value, { decimals });

  return (
    <Reveal delay={index * 0.08} className="text-center sm:text-left">
      <div
        ref={ref}
        className="font-display text-5xl font-light tracking-tight text-charcoal md:text-6xl"
      >
        {prefix}
        {display}
        {suffix}
      </div>
      <p className="mt-3 text-[15px] leading-relaxed text-muted">{label}</p>
    </Reveal>
  );
}

export default function StatsBand() {
  if (!FEATURES.stats) return null;

  return (
    <section
      aria-label="By the numbers"
      className="relative z-10 mx-auto max-w-6xl px-6 py-16 md:py-20"
    >
      <div className="hairline mb-12" />
      <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {STATS.map((stat, i) => (
          <Stat key={stat.label} stat={stat} index={i} />
        ))}
      </div>
      <div className="hairline mt-12" />
    </section>
  );
}

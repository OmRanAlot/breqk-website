import { useRef, useEffect, useState } from 'react';
import { m, useScroll, useMotionValue, useTransform, useReducedMotion } from 'framer-motion';
import AnimatedHomePhone from './phones/AnimatedHomePhone';
import AnimatedOverlayPhone from './phones/AnimatedOverlayPhone';
import AnimatedLockPhone from './phones/AnimatedLockPhone';

/* ─────────────────────────────────────────────────────────────────────────────
 *  Hero copy (beat 0)
 * ───────────────────────────────────────────────────────────────────────────── */
function HeroCopy() {
  return (
    <div>
      <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-sage" />
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
          Android · No sign-up · 100% on-device
        </span>
      </div>
      <h1 className="font-display text-5xl font-light leading-[1.02] tracking-tight text-charcoal sm:text-6xl md:text-7xl">
        Take a{' '}
        <span className="relative whitespace-nowrap italic">
          Break
          <svg className="absolute -bottom-1 left-0 w-full text-sage" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
            <path d="M2 8C40 3 80 3 120 6s60 4 78 1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </span>
        .
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
        A quiet pause between you and the infinite feed. Break interrupts mindless
        scrolling on Instagram, YouTube, TikTok and more —{' '}
        <span className="text-charcoal">native, instant, and entirely yours.</span>
      </p>
      <div className="mt-8">
        <a
          href="#waitlist"
          className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-charcoal px-7 text-[15px] font-medium text-bg transition hover:bg-charcoal/90"
        >
          Get early access
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="transition group-hover:translate-x-0.5">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>
      <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
        {['Works the second you install', 'No accounts, ever', 'Deeply configurable'].map((t) => (
          <span key={t} className="inline-flex items-center gap-1.5">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 *  Feature beats (1–3)
 * ───────────────────────────────────────────────────────────────────────────── */
const FEATURE_BEATS = [
  {
    eyebrow: 'The Pause',
    heading: ['One breath', 'before the feed.'],
    body: 'Every time you open a blocked app, Break fires a calm, full-screen question. A few seconds to ask: is this intentional?',
    Screen: AnimatedOverlayPhone,
  },
  {
    eyebrow: 'Dashboard',
    heading: ['Your day,', 'honestly.'],
    body: 'Real screen time, unlock count, and your top apps — pulled straight from your device. No estimates, never inflated.',
    Screen: AnimatedHomePhone,
  },
  {
    eyebrow: 'Scroll Budget',
    heading: ["When time's up,", 'it means it.'],
    body: 'Give yourself 5 minutes of scrolling per hour. When the budget depletes, the feed locks. Your future self gets a vote.',
    Screen: AnimatedLockPhone,
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
 *  Reduced-motion fallback
 * ───────────────────────────────────────────────────────────────────────────── */
function Static() {
  return (
    <section id="intro" className="relative z-20 -mt-[38vh] bg-bg px-6 pb-20 pt-12 before:pointer-events-none before:absolute before:inset-x-0 before:-top-20 before:h-20 before:bg-gradient-to-b before:from-transparent before:to-bg md:-mt-[42vh]">
      <div className="mx-auto max-w-6xl">
        <HeroCopy />
        <div className="mt-24 space-y-20">
          {FEATURE_BEATS.map(({ eyebrow, heading, body }) => (
            <div key={eyebrow} className="max-w-2xl">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">{eyebrow}</span>
              <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] tracking-tight text-charcoal md:text-5xl">{heading[0]}<br />{heading[1]}</h2>
              <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────────────────────
 *  PhoneShowcase — combined hero + 3 feature beats, one sticky section.
 *
 *  Manual scroll tracking (window scrollY + offsetTop) is used instead of
 *  Framer Motion's target-based useScroll, which is unreliable when the
 *  section has a negative margin overlapping a previous sticky section.
 *
 *  Section height: 540vh → scrollable range = 540vh − 100vh = 440vh
 *
 *  Non-overlapping beat windows (beat N is at opacity 0 before beat N+1 starts):
 *    Beat 0 (hero):     0.00 → 0.18  hold  |  0.18 → 0.25  out  |  gone by 0.25
 *    Beat 1 (overlay):  0.28 → 0.35  in    |  0.35 → 0.50  hold |  0.50 → 0.57  out  |  gone by 0.57
 *    Beat 2 (home):     0.60 → 0.67  in    |  0.67 → 0.78  hold |  0.78 → 0.85  out  |  gone by 0.85
 *    Beat 3 (lock):     0.88 → 0.95  in    |  0.95 → 1.00  hold
 * ───────────────────────────────────────────────────────────────────────────── */
export default function PhoneShowcase() {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();

  // Manual scroll progress — reliable regardless of negative margins or sticky stacking
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let sectionTop = 0;
    let scrollable = 0;

    function measure() {
      sectionTop = el.getBoundingClientRect().top + window.scrollY;
      scrollable = el.offsetHeight - window.innerHeight;
    }

    measure();
    window.addEventListener('resize', measure, { passive: true });

    const unsub = scrollY.on('change', (y) => {
      if (scrollable <= 0) return;
      progress.set(Math.max(0, Math.min(1, (y - sectionTop) / scrollable)));
    });

    return () => {
      unsub();
      window.removeEventListener('resize', measure);
    };
  }, [scrollY, progress]);

  // ── Copy: strictly non-overlapping ──────────────────────────────────────────
  const c0o = useTransform(progress, [0.00, 0.18, 0.25], [1, 1, 0]);
  const c0y = useTransform(progress, [0.18, 0.25],        [0, -44]);

  const c1o = useTransform(progress, [0.28, 0.35, 0.50, 0.57], [0, 1, 1, 0]);
  const c1y = useTransform(progress, [0.28, 0.35, 0.50, 0.57], [44, 0, 0, -44]);

  const c2o = useTransform(progress, [0.60, 0.67, 0.78, 0.85], [0, 1, 1, 0]);
  const c2y = useTransform(progress, [0.60, 0.67, 0.78, 0.85], [44, 0, 0, -44]);

  const c3o = useTransform(progress, [0.88, 0.95, 1.00], [0, 1, 1]);
  const c3y = useTransform(progress, [0.88, 0.95],        [44, 0]);

  // ── Phone screens (smooth crossfades, timed with copy) ──────────────────────
  // Overlay covers beats 0 + 1
  const s1 = useTransform(progress, [0.00, 0.53, 0.60], [1, 1, 0]);
  const s2 = useTransform(progress, [0.53, 0.60, 0.80, 0.87], [0, 1, 1, 0]);
  const s3 = useTransform(progress, [0.80, 0.87, 1.00], [0, 1, 1]);

  // Fire once when the home screen crossfades in so its bar animations trigger
  const [homeActive, setHomeActive] = useState(false);
  useEffect(() => {
    return progress.on('change', (v) => {
      if (v >= 0.57) setHomeActive(true);
    });
  }, [progress]);

  // ── Progress dots ────────────────────────────────────────────────────────────
  const d0 = useTransform(progress, [0.00, 0.18, 0.25], [1.5, 1.5, 1]);
  const d1 = useTransform(progress, [0.28, 0.35, 0.50, 0.57], [1, 1.5, 1.5, 1]);
  const d2 = useTransform(progress, [0.60, 0.67, 0.78, 0.85], [1, 1.5, 1.5, 1]);
  const d3 = useTransform(progress, [0.88, 0.95, 1.00], [1, 1.5, 1.5]);

  if (prefersReduced) return <Static />;

  return (
    <section
      ref={ref}
      id="intro"
      className="relative z-20 -mt-[38vh] bg-bg md:-mt-[42vh]"
      style={{ height: '540vh' }}
    >
      {/* gradient fade — blends with Reclaim above */}
      <div className="pointer-events-none absolute inset-x-0 -top-20 h-20 bg-gradient-to-b from-transparent to-bg" />

      <div className="sticky top-0 flex h-screen items-center">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 px-6 lg:grid-cols-[1fr_auto] lg:gap-20">

          {/* ── Copy column ─────────────────────────────────────────────────── */}
          <div className="relative h-[460px] overflow-hidden md:h-[480px]">

            {/* Beat 0: hero */}
            <m.div style={{ opacity: c0o, y: c0y }} className="absolute inset-0 flex flex-col justify-center">
              <HeroCopy />
            </m.div>

            {/* Beats 1–3: features */}
            {FEATURE_BEATS.map(({ eyebrow, heading, body }, i) => {
              const opacities = [c1o, c2o, c3o];
              const ys       = [c1y, c2y, c3y];
              return (
                <m.div
                  key={eyebrow}
                  style={{ opacity: opacities[i], y: ys[i] }}
                  className="absolute inset-0 flex flex-col justify-center"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">{eyebrow}</span>
                  <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] tracking-tight text-charcoal md:text-5xl lg:text-6xl">
                    {heading[0]}<br />{heading[1]}
                  </h2>
                  <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted">{body}</p>
                </m.div>
              );
            })}
          </div>

          {/* ── Phone + dots ─────────────────────────────────────────────────── */}
          <div className="hidden flex-col items-center gap-5 lg:flex">
            <div className="w-[260px]">
              <div className="rounded-[2.6rem] border-[3px] border-charcoal/90 bg-charcoal p-[10px] shadow-[0_40px_90px_-30px_rgba(26,26,26,0.5)]">
                <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem]">
                  <div className="absolute left-1/2 top-2 z-20 h-[5px] w-12 -translate-x-1/2 rounded-full bg-charcoal/55" />
                  <m.div style={{ opacity: s1 }} className="absolute inset-0"><AnimatedOverlayPhone /></m.div>
                  <m.div style={{ opacity: s2 }} className="absolute inset-0"><AnimatedHomePhone isActive={homeActive} /></m.div>
                  <m.div style={{ opacity: s3 }} className="absolute inset-0"><AnimatedLockPhone /></m.div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {[d0, d1, d2, d3].map((scale, i) => (
                <m.span key={i} style={{ scale }} className="block h-1.5 w-1.5 rounded-full bg-charcoal/35" />
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

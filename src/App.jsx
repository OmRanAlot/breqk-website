import { useRef, useState } from 'react';
import {
  LazyMotion,
  domAnimation,
  MotionConfig,
  m,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from 'framer-motion';
import Reveal from './components/motion/Reveal';
import Parallax from './components/motion/Parallax';
import Navbar from './components/Navbar';
import Reclaim from './components/Reclaim';
import StatsBand from './components/StatsBand';
import { FEATURES } from './config';

/* ════════════════════════════════════════════════════════════════════════
 *  EDIT YOUR IMAGES HERE
 *  ────────────────────────────────────────────────────────────────────────
 *  Drop image files into the /public folder, then point to them with a
 *  leading slash, e.g.  hero: '/screens/home.png'
 *
 *  Any slot left as null renders a labeled placeholder box so the layout
 *  never breaks while you're still gathering assets. Phone screenshots look
 *  best at a 9:19.5 ratio (e.g. 1080×2340) — the real device aspect.
 * ═══════════════════════════════════════════════════════════════════════ */
const IMAGES = {
  // The three phone screenshots in the "See it in action" section.
  screenHome: null,        // e.g. '/screens/home.png'      — dashboard
  screenOverlay: null,     // e.g. '/screens/overlay.png'   — "Is this intentional?"
  screenCustomize: null,   // e.g. '/screens/customize.png' — settings / scroll budget
};

/* ════════════════════════════════════════════════════════════════════════
 *  EDIT YOUR LINKS / COPY HERE
 * ═══════════════════════════════════════════════════════════════════════ */
const CONFIG = {
  // Where the waitlist form POSTs. Paste a Formspree endpoint (or any service
  // that accepts a POST with an `email` field). Until you set this, the form
  // runs in demo mode and just shows the success state without sending.
  // Example: 'https://formspree.io/f/xxxxxxx'
  waitlistEndpoint: '',

  githubUrl: '#',          // e.g. 'https://github.com/you/breqk'
  contactEmail: 'hello@breqk.app',
  twitterUrl: '#',
  tiktokUrl: '#',
};

/* ── Tiny inline icon set (stroke style matches the app's react-native-svg icons) ── */
const Icon = ({ d, size = 22, fill = false }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={fill ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth={1.5}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const icons = {
  pause: ['M10 4H6v16h4z', 'M18 4h-4v16h4z'],
  layers: ['M12 2L2 7l10 5 10-5-10-5z', 'M2 17l10 5 10-5', 'M2 12l10 5 10-5'],
  clock: ['M12 22a10 10 0 100-20 10 10 0 000 20z', 'M12 6v6l4 2'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z'],
  bolt: ['M13 2L3 14h7l-1 8 10-12h-7l1-8z'],
  chart: ['M3 3v18h18', 'M18 17V9', 'M13 17V5', 'M8 17v-4'],
  check: 'M20 6L9 17l-5-5',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  github: [
    'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0019.5 5.05 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005.5 5.05 5.44 5.44 0 004 8.92c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009.5 18.51V22',
  ],
};

/* ── The breathing-ring centerpiece — recreated from the app's delay overlay ── */
function BreathingRing({ children }) {
  return (
    <div className="relative flex h-52 w-52 items-center justify-center overflow-visible select-none">
      {/* expanding ripple rings */}
      <span className="absolute h-44 w-44 rounded-full border border-charcoal/25 animate-ripple" />
      <span className="absolute h-44 w-44 rounded-full border border-charcoal/25 animate-ripple-delayed" />
      {/* static breathing ring */}
      <span className="absolute h-44 w-44 rounded-full border border-charcoal/15 animate-breathe" />
      <div className="relative z-10 text-center px-6">{children}</div>
    </div>
  );
}

/* ── Pointer-driven tilt for the hero phone (desktop only; off for reduced-motion) ── */
function TiltCard({ children, className, max = 9 }) {
  const prefersReduced = useReducedMotion();
  const mvX = useMotionValue(0);
  const mvY = useMotionValue(0);
  const rotateX = useSpring(mvX, { stiffness: 150, damping: 18 });
  const rotateY = useSpring(mvY, { stiffness: 150, damping: 18 });

  if (prefersReduced) return <div className={className}>{children}</div>;

  const handleMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mvX.set(-py * max);
    mvY.set(px * max);
  };
  const reset = () => {
    mvX.set(0);
    mvY.set(0);
  };

  return (
    <m.div
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </m.div>
  );
}

/* ── Phone frame that shows an IMAGES slot or a labeled placeholder ── */
function Phone({ src, label, tag }) {
  return (
    <div className="relative mx-auto w-full max-w-[230px] overflow-visible">
      <div className="rounded-[2.2rem] border-[3px] border-charcoal/90 bg-charcoal p-2 shadow-[0_24px_60px_-20px_rgba(26,26,26,0.45)]">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[1.6rem] bg-card">
          {/* notch */}
          <div className="absolute left-1/2 top-2 z-20 h-1.5 w-16 -translate-x-1/2 rounded-full bg-charcoal/80" />
          {src ? (
            <img src={src} alt={label} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-bg px-4 text-center">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {tag}
              </span>
              <span className="text-xs text-muted/70">{label}</span>
              <span className="mt-2 font-mono text-[9px] text-muted/50">
                add image in code
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Waitlist email form ── */
function Waitlist({ id }) {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | loading | done | error

  const submit = async (e) => {
    e.preventDefault();
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setState('error');
      return;
    }
    setState('loading');

    // Demo mode: no endpoint configured yet → just celebrate locally.
    if (!CONFIG.waitlistEndpoint) {
      setTimeout(() => setState('done'), 500);
      return;
    }
    try {
      const res = await fetch(CONFIG.waitlistEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email }),
      });
      setState(res.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <div
        id={id}
        className="flex items-center gap-3 rounded-2xl border border-sage/40 bg-seafoam/20 px-5 py-4 animate-fadeUp"
      >
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage text-card">
          <Icon d={icons.check} size={18} />
        </span>
        <p className="text-sm text-charcoal">
          You're on the list. We'll email you the moment Breqk drops.
        </p>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={submit} className="w-full">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state === 'error') setState('idle');
          }}
          placeholder="you@email.com"
          aria-label="Email address"
          className="h-13 flex-1 rounded-full border border-border bg-card px-5 py-3.5 text-[15px] text-charcoal outline-none transition focus:border-charcoal placeholder:text-muted/60"
        />
        <button
          type="submit"
          disabled={state === 'loading'}
          className="group inline-flex h-[52px] items-center justify-center gap-2 rounded-full bg-charcoal px-7 text-[15px] font-medium text-bg transition hover:bg-charcoal/90 disabled:opacity-60"
        >
          {state === 'loading' ? 'Joining…' : 'Get early access'}
          <span className="transition group-hover:translate-x-0.5">
            <Icon d={icons.arrow} size={17} />
          </span>
        </button>
      </div>
      {state === 'error' && (
        <p className="mt-2 pl-1 text-xs text-red-600">
          Enter a valid email address.
        </p>
      )}
      <p className="mt-2.5 pl-1 text-xs text-muted">
        Android only, for now · No spam · Just one launch email
      </p>
    </form>
  );
}

/* ── Section heading helper ── */
function Eyebrow({ children }) {
  return (
    <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
      {children}
    </span>
  );
}

const PLATFORMS = [
  'Instagram Reels',
  'YouTube Shorts',
  'TikTok',
  'Reddit',
  'X / Twitter',
  'Snapchat',
];

export default function App() {
  const heroRef = useRef(null);
  const introRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress: introEnter } = useScroll({
    target: introRef,
    offset: ['start end', 'start 0.42'],
  });
  const introY = useTransform(introEnter, [0, 1], [120, 0]);

  const features = [
    {
      icon: icons.pause,
      title: 'App-open delay',
      body: 'A calm, full-screen pause before any blocked app opens. A few seconds to ask: is this intentional?',
    },
    {
      icon: icons.bolt,
      title: 'Reels & Shorts blocking',
      body: 'Surgically removes Reels and Shorts while the rest of the app keeps working. DMs and posts stay untouched.',
    },
    {
      icon: icons.clock,
      title: 'Scroll budget',
      body: 'Give yourself, say, 5 minutes of scrolling per hour. When the budget runs out, the feed locks until it resets.',
    },
    {
      icon: icons.layers,
      title: 'Custom modes',
      body: 'Study Mode, Bedtime, or your own. Schedule them to switch on automatically when you need them most.',
    },
    {
      icon: icons.shield,
      title: 'Commitment lock',
      body: 'Optional uninstall protection adds friction to impulsive deletion, so a weak moment can’t undo your week.',
    },
    {
      icon: icons.chart,
      title: 'Honest dashboard',
      body: 'Real screen time, unlocks, and your top apps today — pulled straight from the device, never inflated.',
    },
  ];

  const steps = [
    {
      n: '01',
      title: 'Install the app',
      body: 'Sideload the APK and open Breqk. No account, no sign-up, nothing to configure first.',
    },
    {
      n: '02',
      title: 'Grant one permission',
      body: 'Flip on Accessibility access so Breqk can spot Reels and Shorts. Everything stays on your device.',
    },
    {
      n: '03',
      title: 'It just works',
      body: 'Protection is live immediately. Open Instagram and the pause is already there. Tune it whenever you like.',
    },
  ];

  const faqs = [
    {
      q: 'Is Breqk really free / private?',
      a: 'Breqk runs entirely on your device. There’s no data collection and nothing is transmitted to a server — your usage stats and settings never leave your phone.',
    },
    {
      q: 'Why does it need Accessibility access?',
      a: 'That permission lets Breqk read which screen is in the foreground so it can tell a Reel apart from a DM, and surgically intervene on short-form feeds without blocking the whole app.',
    },
    {
      q: 'Does it block the entire app?',
      a: 'No — that’s the point. A VPN or DNS blocker nukes all of Instagram. Breqk inspects the screen and only steps in on Reels, Shorts, and endless feeds, so messaging and posts still work.',
    },
    {
      q: 'iPhone?',
      a: 'Not yet. Breqk is Android-only for now because it relies on Android’s Accessibility and Usage Stats APIs. Join the waitlist and we’ll tell you if an iOS version lands.',
    },
    {
      q: 'How do I install an APK?',
      a: 'Once you’re off the waitlist we’ll send a signed APK and a 30-second walkthrough: enable “install from unknown sources,” tap the file, done.',
    },
  ];

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="grain relative min-h-screen">
          <Navbar heroRef={heroRef} />

          {/* ─────────────────── HERO — parallax scrollytelling ─────────────────── */}
          <Reclaim ref={heroRef} />

          {/* ─────────────────────────── INTRO ─────────────────────────── */}
          <m.section
            ref={introRef}
            id="intro"
            style={{ y: prefersReduced ? undefined : introY }}
            className="relative z-20 -mt-[38vh] mx-auto max-w-6xl overflow-visible bg-bg px-6 pb-10 pt-10 before:pointer-events-none before:absolute before:inset-x-0 before:-top-20 before:h-20 before:bg-gradient-to-b before:from-transparent before:to-bg md:-mt-[42vh] md:pt-14"
          >
            <div className="grid items-center gap-12 overflow-visible lg:grid-cols-[1.05fr_0.95fr]">
              {/* Left: copy + form */}
              <Reveal delay={0.05}>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                    Android · No sign-up · 100% on-device
                  </span>
                </div>

                <h1 className="font-display text-5xl font-light leading-[1.02] tracking-tight text-charcoal sm:text-6xl md:text-7xl">
                  Take a{' '}
                  <span className="relative whitespace-nowrap italic">
                    breqk
                    <svg
                      className="absolute -bottom-1 left-0 w-full text-sage"
                      viewBox="0 0 200 12"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M2 8C40 3 80 3 120 6s60 4 78 1"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  .
                </h1>

                <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
                  A quiet pause between you and the infinite feed. Breqk interrupts
                  mindless scrolling on Instagram, YouTube, TikTok and more —{' '}
                  <span className="text-charcoal">native, instant, and entirely yours.</span>
                </p>

                <div className="mt-8 max-w-md">
                  <Waitlist id="waitlist-hero" />
                </div>

                {/* trust row */}
                <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted">
                  {['Works the second you install', 'No accounts, ever', 'Deeply configurable'].map(
                    (t) => (
                      <span key={t} className="inline-flex items-center gap-1.5">
                        <Icon d={icons.check} size={15} />
                        {t}
                      </span>
                    )
                  )}
                </div>
              </Reveal>

              {/* Right: breathing ring overlay mock — tilts on pointer */}
              <Reveal delay={0.2} className="flex justify-center overflow-visible">
                <TiltCard className="relative w-full max-w-[300px]">
                  <div className="rounded-[2.6rem] border-[3px] border-charcoal bg-charcoal p-2.5 shadow-[0_40px_90px_-30px_rgba(26,26,26,0.5)]">
                    <div className="relative flex aspect-[9/19.5] flex-col items-center justify-between overflow-visible rounded-[2rem] bg-charcoal py-16">
                      <div className="flex flex-1 items-center justify-center">
                        <BreathingRing>
                          <p className="font-display text-2xl font-light leading-snug text-bg">
                            Is this
                            <br />
                            intentional?
                          </p>
                        </BreathingRing>
                      </div>
                      <div className="w-full space-y-3 px-7">
                        <div className="rounded-full bg-bg py-3 text-center text-sm font-semibold text-charcoal">
                          Back to reality
                        </div>
                        <div className="rounded-full border border-white/20 py-3 text-center text-sm text-white/50">
                          Continue (Wait 3s)
                        </div>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            </div>
          </m.section>

          {/* ─────────────────────── STATISTICS (below hero) ─────────────────────── */}
          {/* Remove by setting FEATURES.stats = false in src/config.js, or delete
              this line + the StatsBand import + src/components/StatsBand.jsx. */}
          <StatsBand />

          {/* ─────────────────────── LOGO / MARQUEE STRIP ─────────────────────── */}
          <section className="relative z-10 mx-auto max-w-6xl px-6 py-8">
            {!FEATURES.stats && <div className="hairline mb-8" />}
            <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
              <m.div
                className="flex w-max font-mono text-xs uppercase tracking-[0.15em] text-muted/70"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
              >
                {[...PLATFORMS, ...PLATFORMS, ...PLATFORMS, ...PLATFORMS].map((p, i) => (
                  <span key={i} className="flex shrink-0 items-center">
                    {p}
                    <span className="px-5 text-sage">·</span>
                  </span>
                ))}
              </m.div>
            </div>
            <div className="hairline mt-8" />
          </section>

          {/* ─────────────────────────── FEATURES ─────────────────────────── */}
          <section id="features" className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28">
            <Reveal className="max-w-2xl">
              <Eyebrow>What it does</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-light leading-tight tracking-tight md:text-5xl">
                Friction, exactly where you need it.
              </h2>
              <p className="mt-4 text-lg text-muted">
                Not a blunt blocker. Breqk reads the screen and steps in only on the
                feeds that pull you under — leaving the parts you actually came for.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f, i) => (
                <Reveal
                  key={f.title}
                  delay={(i % 3) * 0.08}
                  y={18}
                  className="group bg-bg p-7 transition-colors duration-300 hover:bg-card"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-charcoal transition duration-300 group-hover:-translate-y-0.5 group-hover:border-sage group-hover:text-sage">
                    <Icon d={f.icon} size={20} />
                  </div>
                  <h3 className="text-lg font-medium tracking-tight">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.body}</p>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ─────────────────────────── HOW IT WORKS ─────────────────────────── */}
          <section id="how" className="relative z-10 bg-charcoal py-20 text-bg md:py-28">
            <div className="mx-auto max-w-6xl px-6">
              <Reveal className="max-w-2xl">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-seafoam">
                  Three steps
                </span>
                <h2 className="mt-3 font-display text-4xl font-light leading-tight tracking-tight text-bg md:text-5xl">
                  Live in under a minute.
                </h2>
                <p className="mt-4 text-lg text-white/55">
                  No onboarding maze. No premium wall before you feel it work.
                </p>
              </Reveal>

              <div className="mt-16 grid gap-12 md:grid-cols-3">
                {steps.map((s, i) => (
                  <Reveal key={s.n} delay={i * 0.12} className="relative">
                    <div className="mb-5 font-mono text-sm text-seafoam">{s.n}</div>
                    <h3 className="font-display text-2xl font-light text-bg">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/55">{s.body}</p>
                    {i < steps.length - 1 && (
                      <span className="absolute -right-6 top-1.5 hidden text-white/20 md:block">
                        <Icon d={icons.arrow} size={18} />
                      </span>
                    )}
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ─────────────────────────── SCREENSHOTS ─────────────────────────── */}
          <section className="relative z-10 mx-auto max-w-6xl overflow-visible px-6 py-20 md:py-28">
            <Reveal className="mx-auto max-w-2xl text-center">
              <Eyebrow>See it in action</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-light leading-tight tracking-tight md:text-5xl">
                Minimal by design.
              </h2>
              <p className="mt-4 text-lg text-muted">
                The same calm, intentional feel everywhere — from the dashboard to
                the moment it catches you mid-scroll.
              </p>
            </Reveal>

            <div className="mt-16 grid items-end gap-8 overflow-visible sm:grid-cols-3">
              <Parallax speed={24} className="sm:mt-10" innerClassName="w-full">
                <Phone src={IMAGES.screenHome} tag="Home" label="Your day at a glance" />
              </Parallax>
              <Parallax speed={-24} innerClassName="w-full">
                <Phone src={IMAGES.screenOverlay} tag="Pause" label="Is this intentional?" />
              </Parallax>
              <Parallax speed={24} className="sm:mt-10" innerClassName="w-full">
                <Phone src={IMAGES.screenCustomize} tag="Customize" label="Tune every detail" />
              </Parallax>
            </div>
          </section>

          {/* ─────────────────────────── FAQ ─────────────────────────── */}
          <section id="faq" className="relative z-10 mx-auto max-w-3xl px-6 py-20 md:py-24">
            <Reveal className="text-center">
              <Eyebrow>Questions</Eyebrow>
              <h2 className="mt-3 font-display text-4xl font-light tracking-tight md:text-5xl">
                Good to know.
              </h2>
            </Reveal>
            <div className="mt-12 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
              {faqs.map((f, i) => (
                <FaqItem key={i} q={f.q} a={f.a} />
              ))}
            </div>
          </section>

          {/* ─────────────────────────── CLOSING CTA ─────────────────────────── */}
          <section id="waitlist" className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
            <div className="relative overflow-visible rounded-[2rem] border border-border bg-card px-6 py-16 text-center md:py-20">
              {/* faint ring echoes behind the CTA — drift gently on scroll */}
              <div className="pointer-events-none absolute -inset-10 flex items-center justify-center overflow-visible">
                <Parallax speed={20} innerClassName="flex items-center justify-center">
                  <span className="block h-72 w-72 rounded-full border border-charcoal/5" />
                </Parallax>
              </div>
              <div className="pointer-events-none absolute -inset-10 flex items-center justify-center overflow-visible">
                <Parallax speed={-14} innerClassName="flex items-center justify-center">
                  <span className="block h-48 w-48 rounded-full border border-charcoal/5" />
                </Parallax>
              </div>
              <Reveal className="relative">
                <h2 className="mx-auto max-w-xl font-display text-4xl font-light leading-tight tracking-tight md:text-5xl">
                  Your attention is worth protecting.
                </h2>
                <p className="mx-auto mt-4 max-w-md text-lg text-muted">
                  Be first to know when Breqk launches on Android.
                </p>
                <div className="mx-auto mt-8 max-w-md">
                  <Waitlist id="waitlist" />
                </div>
              </Reveal>
            </div>
          </section>

          {/* ─────────────────────────── FOOTER ─────────────────────────── */}
          <footer className="relative z-10 border-t border-border">
            <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span className="absolute h-6 w-6 rounded-full border border-charcoal/30" />
                  <span className="h-1 w-1 rounded-full bg-charcoal" />
                </span>
                <span className="font-medium tracking-tight">Breqk</span>
                <span className="ml-2 text-sm text-muted">Take a breqk.</span>
              </div>

              <div className="flex items-center gap-6 text-sm text-muted">
                <a href={CONFIG.githubUrl} className="inline-flex items-center gap-1.5 transition hover:text-charcoal">
                  <Icon d={icons.github} size={17} /> GitHub
                </a>
                <a href={CONFIG.twitterUrl} className="transition hover:text-charcoal">X</a>
                <a href={CONFIG.tiktokUrl} className="transition hover:text-charcoal">TikTok</a>
                <a href={`mailto:${CONFIG.contactEmail}`} className="transition hover:text-charcoal">
                  Contact
                </a>
              </div>
            </div>
            <div className="mx-auto max-w-6xl px-6 pb-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted/60">
                © {new Date().getFullYear()} Breqk · Android only · Made for your focus
              </p>
            </div>
          </footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

/* ── Collapsible FAQ row ── */
function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((o) => !o)}
      className="flex w-full flex-col px-6 py-5 text-left transition hover:bg-bg"
      aria-expanded={open}
    >
      <span className="flex items-center justify-between gap-4">
        <span className="text-[16px] font-medium text-charcoal">{q}</span>
        <span
          className={`shrink-0 text-muted transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </span>
      <span
        className={`grid transition-all duration-300 ${open ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
      >
        <span className="overflow-hidden text-[15px] leading-relaxed text-muted">{a}</span>
      </span>
    </button>
  );
}

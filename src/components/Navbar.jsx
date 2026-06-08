import { m, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

/* Fixed nav — hidden while the parallax hero is in view, slides down once you scroll past. */
export default function Navbar({ heroRef }) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const navYRaw = useTransform(scrollYProgress, [0, 0.9, 0.97], [-76, -76, 0]);
  const navY = useSpring(navYRaw, { stiffness: 280, damping: 30 });
  const navOpacity = useTransform(scrollYProgress, [0, 0.88, 0.95], [0, 0, 1]);
  const navPointer = useTransform(scrollYProgress, (p) => (p < 0.94 ? 'none' : 'auto'));
  const navBorder = useTransform(scrollYProgress, [0.9, 0.97], ['rgba(229,229,229,0)', 'rgba(229,229,229,1)']);

  if (prefersReduced) {
    return (
      <header className="sticky top-0 z-50 border-b border-border/60 bg-bg/90 backdrop-blur-md">
        <NavInner />
      </header>
    );
  }

  return (
    <m.header
      style={{
        y: navY,
        opacity: navOpacity,
        pointerEvents: navPointer,
        borderBottomColor: navBorder,
      }}
      className="fixed inset-x-0 top-0 z-50 border-b bg-bg/90 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75"
    >
      <NavInner />
    </m.header>
  );
}

function NavInner() {
  return (
    <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
      <a href="#top" className="flex items-center gap-2.5">
        <span className="relative flex h-7 w-7 items-center justify-center">
          <span className="absolute h-7 w-7 rounded-full border border-charcoal/30" />
          <span className="absolute h-3.5 w-3.5 rounded-full border-[1.5px] border-sage" />
          <span className="h-1 w-1 rounded-full bg-charcoal" />
        </span>
        <span className="text-lg font-medium tracking-tight">Breqk</span>
      </a>
      <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
        <a href="#intro" className="transition hover:text-charcoal">
          About
        </a>
        <a href="#features" className="transition hover:text-charcoal">
          Features
        </a>
        <a href="#how" className="transition hover:text-charcoal">
          How it works
        </a>
        <a href="#faq" className="transition hover:text-charcoal">
          FAQ
        </a>
      </nav>
      <a
        href="#waitlist"
        className="rounded-full border border-charcoal/15 bg-card px-5 py-2 text-sm font-medium transition hover:border-charcoal/40"
      >
        Early access
      </a>
    </div>
  );
}

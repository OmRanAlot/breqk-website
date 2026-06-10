import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/* ── Count-up: animates 0 → target once the element scrolls into view.
 * Returns [ref, displayValue]. Attach `ref` to the element you want to
 * watch. Under reduced-motion it snaps straight to the final value.
 *
 * Caller: src/components/StatsBand.jsx
 */
const EASE_OUT = (t) => 1 - Math.pow(1 - t, 3);

export default function useCountUp(target, { duration = 1600, decimals = 0, active } = {}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-15% 0px' });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(0);

  // If `active` is provided explicitly, use it; otherwise fall back to inView.
  const trigger = active !== undefined ? active : inView;

  useEffect(() => {
    if (!trigger) return;

    if (prefersReduced || target === 0) {
      setValue(target);
      return;
    }

    let raf;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(target * EASE_OUT(progress));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [trigger, target, duration, prefersReduced]);

  const display = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return [ref, display];
}

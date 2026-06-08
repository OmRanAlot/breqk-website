import { m } from 'framer-motion';

/* ── Scroll-in reveal: fades + rises into place once on enter ──
 * Replaces the old mount-only `animate-fadeUp`. Under
 * `prefers-reduced-motion` (via <MotionConfig reducedMotion="user">),
 * the y-transform is dropped and only opacity fades — no motion sickness.
 */
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 24,
  duration = 0.7,
  once = true,
  className,
  ...rest
}) {
  const Comp = m[as] ?? m.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-10% 0px -10% 0px' }}
      transition={{ duration, ease: EASE_OUT_EXPO, delay }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

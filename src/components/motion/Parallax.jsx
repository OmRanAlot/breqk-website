import { useRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/* ── Scroll parallax: drifts an element on a compositor-only `y` as it
 * passes through the viewport. `speed` is the peak travel in px (positive =
 * moves up faster than scroll, creating depth). Honors reduced-motion by
 * collapsing travel to zero.
 *
 * The scroll target is a static wrapper; only the inner layer transforms.
 * Padding + negative margin reserve room for drift, box-shadows, and 3D tilt
 * without shifting layout. (Root overflow-x:hidden was removed — it forced
 * overflow-y:auto and clipped all vertical parallax.)
 */
const SHADOW_BUFFER = 72;

export default function Parallax({
  children,
  as = 'div',
  speed = 60,
  className,
  innerClassName,
  style,
  ...rest
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const Comp = as === 'div' ? 'div' : as;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const travel = prefersReduced ? 0 : speed;
  const y = useTransform(scrollYProgress, [0, 1], [travel, -travel]);
  const pad = Math.abs(travel) + (travel !== 0 ? SHADOW_BUFFER : 0);

  return (
    <Comp
      ref={ref}
      className={className}
      style={{
        ...(pad > 0
          ? {
              marginTop: -pad,
              marginBottom: -pad,
              paddingTop: pad,
              paddingBottom: pad,
            }
          : {}),
        ...style,
      }}
      {...rest}
    >
      <m.div style={{ y }} className={innerClassName}>
        {children}
      </m.div>
    </Comp>
  );
}

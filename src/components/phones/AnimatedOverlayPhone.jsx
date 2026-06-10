import { m } from 'framer-motion';

const R = 28;
const CIRCUMFERENCE = 2 * Math.PI * R; // ≈ 175.9

export default function AnimatedOverlayPhone() {
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#111111]">
      <div className="flex-[2]" />

      {/* heading */}
      <div className="px-4 text-center">
        <p className="font-display text-[13px] font-light leading-snug text-white">
          Is this
          <br />
          intentional?
        </p>
        <p className="mt-2 text-[6.5px] leading-relaxed text-white/40 px-2">
          You opened YouTube. Tether helps you stay focused. Reclaim your time now.
        </p>
      </div>

      <div className="flex-1" />

      {/* countdown ring */}
      <svg width="72" height="72" viewBox="0 0 72 72" overflow="visible">
        {/* dim base ring */}
        <circle
          cx="36" cy="36" r={R}
          fill="none"
          stroke="white"
          strokeOpacity="0.15"
          strokeWidth="1.5"
        />
        {/* animated countdown arc — rotated so it starts from 12 o'clock */}
        <g transform="rotate(-90, 36, 36)">
          <m.circle
            cx="36" cy="36" r={R}
            fill="none"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            animate={{ strokeDashoffset: [0, CIRCUMFERENCE] }}
            transition={{
              duration: 4,
              ease: 'linear',
              repeat: Infinity,
              repeatDelay: 0.7,
            }}
          />
        </g>
        {/* pause icon in center */}
        <rect x="30" y="28" width="4" height="16" rx="1.5" fill="white" opacity="0.7" />
        <rect x="38" y="28" width="4" height="16" rx="1.5" fill="white" opacity="0.7" />
      </svg>

      <p className="mt-2 text-[5.5px] font-mono uppercase tracking-[0.18em] text-white/30">
        Breathing Space
      </p>

      <div className="flex-1" />

      {/* action buttons */}
      <div className="w-full space-y-1.5 px-3 pb-5">
        <div className="rounded-full bg-white py-2 text-center text-[8px] font-semibold text-charcoal">
          ↩ Back to Reality
        </div>
        <div className="rounded-full border border-white/20 py-2 text-center text-[8px] text-white/45">
          ⏳ Wait (15s)
        </div>
      </div>
    </div>
  );
}

import { m } from 'framer-motion';
import useCountUp from '../../hooks/useCountUp';

const APPS = [
  { name: 'Instagram', time: '32m', pct: 97 },
  { name: 'Chrome',    time: '17m', pct: 52 },
  { name: 'YouTube',   time: '13m', pct: 40 },
  { name: 'Spotify',   time: '4m',  pct: 12 },
];

export default function AnimatedHomePhone({ isActive = false }) {
  const [timeRef, timeDisplay] = useCountUp(87, { duration: 1800, active: isActive });
  const rawMins = Math.round(parseFloat(timeDisplay.replace(/,/g, '')));
  const hours = Math.floor(rawMins / 60);
  const mins  = rawMins % 60;

  const [unlocksRef, unlocksDisplay] = useCountUp(40, { duration: 1600, active: isActive });
  const [notifsRef,  notifsDisplay]  = useCountUp(71, { duration: 1700, active: isActive });

  return (
    <div className="flex h-full w-full flex-col bg-[#F5F5F3] px-3.5 pt-5 pb-4 overflow-hidden">

      {/* status bar */}
      <div className="mb-2 flex justify-between font-mono text-[6.5px] text-charcoal/30">
        <span>8:32</span>
        <span>▌▌▌ 100%</span>
      </div>

      {/* header */}
      <m.div
        className="mb-3 flex items-center justify-between"
        initial={{ opacity: 0, y: 8 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0 }}
      >
        <span className="text-[13px] font-semibold tracking-tight text-charcoal">Break</span>
        <span className="rounded-full bg-sage/15 px-2 py-0.5 font-mono text-[7px] uppercase tracking-wide text-sage">
          Active
        </span>
      </m.div>

      {/* 3 stat cards */}
      <div className="mb-3 grid grid-cols-3 gap-1.5">
        {[
          { ref: timeRef,    value: `${hours}h ${String(mins).padStart(2, '0')}m`, label: 'Screen Time' },
          { ref: unlocksRef, value: unlocksDisplay, label: 'Unlocks' },
          { ref: notifsRef,  value: notifsDisplay,  label: 'Notifs' },
        ].map(({ ref: cardRef, value, label }, i) => (
          <m.div
            key={label}
            ref={cardRef}
            className="rounded-xl border border-border bg-white p-2"
            initial={{ opacity: 0, y: 12 }}
            animate={isActive ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.08 + i * 0.1 }}
          >
            <div className="text-[11px] font-semibold leading-none tabular-nums text-charcoal">
              {value}
            </div>
            <div className="mt-1.5 text-[6px] uppercase leading-none tracking-wide text-muted/70">
              {label}
            </div>
          </m.div>
        ))}
      </div>

      {/* scroll budget */}
      <m.div
        className="mb-3 rounded-xl border border-border bg-white p-3"
        initial={{ opacity: 0, y: 12 }}
        animate={isActive ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.32 }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[7px] uppercase tracking-widest text-muted">
            Scroll Budget
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-sage" />
        </div>
        <div className="mb-2 text-[11px] font-semibold text-sage">3:21 remaining</div>
        <div className="h-[4px] w-full overflow-hidden rounded-full bg-border">
          <div
            className="h-full rounded-full bg-sage transition-[width] duration-700 ease-out"
            style={{
              width: isActive ? '67%' : '0%',
              transitionDelay: isActive ? '420ms' : '0ms',
            }}
          />
        </div>
        <div className="mt-1.5 text-[6.5px] text-muted">5 min allowed per 60 min window</div>
      </m.div>

      {/* top apps */}
      <m.div
        className="min-h-0 flex-1"
        initial={{ opacity: 0 }}
        animate={isActive ? { opacity: 1 } : {}}
        transition={{ duration: 0.35, delay: 0.44 }}
      >
        <div className="mb-2 flex items-center justify-between">
          <span className="font-mono text-[7px] uppercase tracking-wide text-muted">
            Today's Top Apps
          </span>
          <span className="text-[7px] font-medium text-charcoal">1h 27m</span>
        </div>
        <div className="space-y-2.5">
          {APPS.map((app, i) => (
            <div key={app.name}>
              <div className="mb-1 flex justify-between">
                <span className="text-[8px] font-medium text-charcoal">{app.name}</span>
                <span className="text-[8px] text-muted">{app.time}</span>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full rounded-full bg-charcoal/70 transition-[width] duration-500 ease-out"
                  style={{
                    width: isActive ? `${app.pct}%` : '0%',
                    transitionDelay: isActive ? `${520 + i * 80}ms` : '0ms',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </m.div>

    </div>
  );
}

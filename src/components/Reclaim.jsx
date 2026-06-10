import { forwardRef } from 'react';
import { m, useScroll, useTransform, useReducedMotion } from 'framer-motion';

/* ════════════════════════════════════════════════════════════════════════
 *  HERO PARALLAX — opening scrollytelling moment (site hero).
 *  A tall scroll track with a sticky-pinned stage. As you scroll:
 *    1. a chaotic stack of short-form "feed" tiles drifts apart and falls away
 *    2. an open, calm space (the breathing-ring motif) expands behind them
 *    3. the copy crosses from "the feed owns you" → "take it back" → "live"
 *  Under prefers-reduced-motion it collapses to a clean static statement.
 *  Lazy-loaded from src/App.jsx so its weight never blocks first paint.
 * ════════════════════════════════════════════════════════════════════════ */

/* ── EDIT HERO PHONE SCREENSHOTS HERE ────────────────────────────────────
 * Drop images into /public (e.g. /public/hero/reel-1.jpg), then point below.
 * null = styled placeholder — layout still works while you gather assets.
 */
export const HERO_IMAGES = {
  reelInstagram: null,   // e.g. '/hero/reel-instagram.jpg'
  reelTiktok: null,      // e.g. '/hero/reel-tiktok.jpg'
  shortYoutube: null,    // e.g. '/hero/short-youtube.jpg'
  reelSnap: null,        // e.g. '/hero/reel-snap.jpg'
  feedTwitter: null,     // e.g. '/hero/feed-x.jpg'
  reelInstagram2: null,
  reelTiktok2: null,
  shortYoutube2: null,
  reelMixed: null,
  storyInstagram: null,
  liveTiktok: null,
  doomscroll: null,
};

/** Skeleton bar — empty content placeholder */
function Skel({ className = '' }) {
  return <span className={`block rounded-full bg-white/10 ${className}`} />;
}

const SIZES = {
  sm: { w: 'w-[7.25rem]', h: 'h-[13rem]', notch: 'w-10' },
  md: { w: 'w-32', h: 'h-[14.5rem]', notch: 'w-12' },
  lg: { w: 'w-[9.5rem]', h: 'h-[17rem]', notch: 'w-14' },
};

// Phones — chaotic spread, staggered exit windows.
const PHONES = [
  { rest: { x: -300, y: -105, r: -14 }, exit: { x: -620, y: 480, r: -62 }, out: [0.04, 0.56], platform: 'instagram', size: 'md', image: HERO_IMAGES.reelInstagram, z: 3 },
  { rest: { x: -95, y: -210, r: 9 }, exit: { x: -220, y: -640, r: 34 }, out: [0.05, 0.57], platform: 'tiktok', size: 'lg', image: HERO_IMAGES.reelTiktok, z: 5 },
  { rest: { x: 35, y: -185, r: -5 }, exit: { x: 120, y: -520, r: -22 }, out: [0.06, 0.58], platform: 'youtube', size: 'md', image: HERO_IMAGES.shortYoutube, z: 4 },
  { rest: { x: 180, y: -178, r: 16 }, exit: { x: 680, y: -340, r: 58 }, out: [0.05, 0.57], platform: 'tiktok', size: 'sm', image: HERO_IMAGES.reelTiktok2, z: 2 },
  { rest: { x: 225, y: 34, r: -8 }, exit: { x: 720, y: 520, r: 44 }, out: [0.07, 0.59], platform: 'instagram', size: 'md', image: HERO_IMAGES.reelInstagram2, z: 6 },
  { rest: { x: -155, y: 15, r: 11 }, exit: { x: -640, y: 380, r: -48 }, out: [0.06, 0.58], platform: 'snapchat', size: 'sm', image: HERO_IMAGES.reelSnap, z: 1 },
  { rest: { x: -30, y: 50, r: -12 }, exit: { x: -60, y: 680, r: -28 }, out: [0.08, 0.60], platform: 'youtube', size: 'lg', image: HERO_IMAGES.shortYoutube2, z: 7 },
  { rest: { x: 110, y: 28, r: 6 }, exit: { x: 540, y: 420, r: 38 }, out: [0.07, 0.59], platform: 'x', size: 'sm', image: HERO_IMAGES.feedTwitter, z: 2 },
  { rest: { x: -120, y: -180, r: 4 }, exit: { x: -420, y: -550, r: -18 }, out: [0.09, 0.45], platform: 'instagram', size: 'sm', image: HERO_IMAGES.storyInstagram, z: 8 },
  { rest: { x: 135, y: -225, r: -18 }, exit: { x: 420, y: -600, r: 52 }, out: [0.08, 0.60], platform: 'tiktok', size: 'md', image: HERO_IMAGES.liveTiktok, z: 4 },
  { rest: { x: -235, y: -195, r: -20 }, exit: { x: -560, y: -500, r: -35 }, out: [0.1, 0.45], platform: 'youtube', size: 'sm', image: HERO_IMAGES.reelMixed, z: 3 },
  { rest: { x: -60, y: -240, r: -16 }, exit: { x: 180, y: 900, r: 24 }, out: [0.09, 0.61], platform: 'instagram', size: 'md', image: HERO_IMAGES.doomscroll, z: 5 },
  // extra phones — outer columns left/right to frame the text
  { rest: { x: -345, y: -30, r: 13 }, exit: { x: -820, y: 260, r: -42 }, out: [0.04, 0.54], platform: 'x', size: 'sm', image: null, z: 2 },
  { rest: { x: -330, y: 90, r: -7 }, exit: { x: -780, y: 460, r: -38 }, out: [0.05, 0.55], platform: 'instagram', size: 'sm', image: null, z: 1 },
  { rest: { x: 325, y: -20, r: -11 }, exit: { x: 820, y: 300, r: 40 }, out: [0.04, 0.54], platform: 'tiktok', size: 'sm', image: null, z: 2 },
  { rest: { x: 310, y: 80, r: 8 }, exit: { x: 800, y: 480, r: 36 }, out: [0.05, 0.55], platform: 'youtube', size: 'sm', image: null, z: 3 },
  // extra phones — diagonal corners
  { rest: { x: 265, y: -160, r: 22 }, exit: { x: 700, y: -480, r: 58 }, out: [0.06, 0.56], platform: 'instagram', size: 'sm', image: null, z: 1 },
  { rest: { x: -255, y: 140, r: -19 }, exit: { x: -680, y: 520, r: -50 }, out: [0.07, 0.57], platform: 'snapchat', size: 'sm', image: null, z: 2 },
  { rest: { x: 80, y: 180, r: 6 }, exit: { x: 210, y: 760, r: 24 }, out: [0.08, 0.58], platform: 'tiktok', size: 'sm', image: null, z: 3 },
  { rest: { x: -165, y: -250, r: -13 }, exit: { x: -440, y: -700, r: -32 }, out: [0.06, 0.57], platform: 'youtube', size: 'sm', image: null, z: 2 },
  { rest: { x: -350, y: -240, r: -13 }, exit: { x: -900, y: -600, r: -22 }, out: [0.02, 0.64], platform: 'youtube', size: 'sm', image: null, z: 2 },
  { rest: { x: -400, y: -100, r: -3 }, exit: { x: -850, y: -200, r: -55 }, out: [0.02, 0.64], platform: 'youtube', size: 'sm', image: null, z: 2 },


];

const FLOATERS = [
  { type: 'notification', rest: { x: -280, y: -185, r: -6 }, exit: { x: -700, y: -200, r: -20 }, out: [0.04, 0.55], platform: 'instagram' },
  { type: 'notification', rest: { x: 260, y: -185, r: 8 }, exit: { x: 760, y: -280, r: 22 }, out: [0.05, 0.56], platform: 'tiktok' },
  { type: 'bell', rest: { x: -260, y: 190, r: 10 }, exit: { x: -680, y: 320, r: -15 }, out: [0.06, 0.57] },
  { type: 'bell', rest: { x: 295, y: -185, r: -12 }, exit: { x: 800, y: -340, r: 18 }, out: [0.05, 0.56] },
  { type: 'heart', rest: { x: -300, y: 185, r: -8 }, exit: { x: -750, y: 340, r: -30 }, out: [0.07, 0.58] },
  { type: 'heart', rest: { x: 315, y: 175, r: 14 }, exit: { x: 820, y: 420, r: 40 }, out: [0.06, 0.57] },
  { type: 'mention', rest: { x: -325, y: -175, r: 5 }, exit: { x: -780, y: -320, r: -12 }, out: [0.08, 0.59] },
  { type: 'mention', rest: { x: 305, y: 180, r: -6 }, exit: { x: 780, y: 560, r: 16 }, out: [0.07, 0.58] },
  { type: 'live', rest: { x: -40, y: -195, r: -4 }, exit: { x: -100, y: -700, r: -18 }, out: [0.09, 0.60] },
  { type: 'pill', rest: { x: 200, y: 185, r: 7 }, exit: { x: 650, y: 620, r: 28 }, out: [0.08, 0.59] },
  { type: 'pill', rest: { x: -130, y: -195, r: 12 }, exit: { x: -400, y: -650, r: -25 }, out: [0.10, 0.61] },
  { type: 'badge', rest: { x: 170, y: -195, r: -10 }, exit: { x: 500, y: -680, r: 20 }, out: [0.09, 0.60] },
  // extra floaters — side columns near center y (x pushed far enough to clear text)
  { type: 'heart', rest: { x: 250, y: -55, r: 9 }, exit: { x: 780, y: -220, r: 30 }, out: [0.05, 0.56] },
  { type: 'heart', rest: { x: -248, y: 45, r: -10 }, exit: { x: -760, y: 200, r: -28 }, out: [0.06, 0.57] },
  { type: 'bell', rest: { x: 280, y: 55, r: 8 }, exit: { x: 820, y: 280, r: 22 }, out: [0.07, 0.58] },
  { type: 'bell', rest: { x: -270, y: -65, r: -7 }, exit: { x: -800, y: -260, r: -20 }, out: [0.06, 0.57] },
  { type: 'notification', rest: { x: 85, y: -215, r: 6 }, exit: { x: 220, y: -740, r: 20 }, out: [0.04, 0.54], platform: 'youtube' },
  { type: 'notification', rest: { x: -75, y: 215, r: -5 }, exit: { x: -190, y: 760, r: -18 }, out: [0.05, 0.55], platform: 'snapchat' },
  { type: 'mention', rest: { x: -170, y: 175, r: 7 }, exit: { x: -520, y: 540, r: -22 }, out: [0.08, 0.58] },
  { type: 'badge', rest: { x: 185, y: 175, r: -9 }, exit: { x: 560, y: 580, r: 28 }, out: [0.07, 0.57] },
  { type: 'pill', rest: { x: 240, y: -170, r: 11 }, exit: { x: 700, y: -560, r: 34 }, out: [0.09, 0.59] },
  { type: 'live', rest: { x: 220, y: 160, r: -6 }, exit: { x: 660, y: 560, r: 24 }, out: [0.08, 0.58] },
];

function PlatformGlyph({ platform, className = '' }) {
  const common = `block ${className}`;
  if (platform === 'instagram') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === 'tiktok') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 3c.5 2.8 2.2 4.5 4.5 4.7V12c-2.8-.1-5.3-1.2-7.2-3v7.8c0 4.2-3.4 7.2-7.5 6.5C3.2 22.2 1 18.8 1 15V3h6.5c0 4.5 3.2 7.8 7.5 7.8V9.8c-1.3-.8-2.2-2.2-2.5-4h4z" />
      </svg>
    );
  }
  if (platform === 'youtube') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.6 7.2a2.5 2.5 0 00-1.8-1.8C18 5 12 5 12 5s-6 0-7.8.4A2.5 2.5 0 002.4 7.2 26 26 0 002 12a26 26 0 00.4 4.8 2.5 2.5 0 001.8 1.8C6 19 12 19 12 19s6 0 7.8-.4a2.5 2.5 0 001.8-1.8A26 26 0 0022 12a26 26 0 00-.4-4.8zM10 15.5V8.5l5.5 3.5L10 15.5z" />
      </svg>
    );
  }
  if (platform === 'snapchat') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2c2.5 0 4.5 1.2 5.8 3.2-.8.3-1.5.7-2.1 1.2.6.1 1.2.3 1.7.6-.7.5-1.3 1.1-1.8 1.8.9-.1 1.8 0 2.6.3-1 .8-1.8 1.8-2.4 3 .5-.1 1.1-.1 1.6 0-.3 1.2-.2 2.5.4 3.6.5 1 1.4 1.8 2.5 2.2-.4.9-1 1.6-1.8 2.2.3.8.5 1.7.5 2.6-1.2.2-2.4-.2-3.4-.9-.5.4-1 .7-1.6 1-1.4.7-3 .7-4.4 0-.6-.3-1.1-.6-1.6-1-1 .7-2.2 1.1-3.4.9 0-.9.2-1.8.5-2.6-.8-.6-1.4-1.3-1.8-2.2 1.1-.4 2-1.2 2.5-2.2.6-1.1.7-2.4.4-3.6.5-.1 1.1-.1 1.6 0-.6-1.2-1.4-2.2-2.4-3 .8-.3 1.7-.4 2.6-.3-.5-.7-1.1-1.3-1.8-1.8.5-.3 1.1-.5 1.7-.6-.6-.5-1.3-.9-2.1-1.2C7.5 3.2 9.5 2 12 2z" />
      </svg>
    );
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2H21l-6.8 7.8L22 22h-6.7l-5.2-6.8L4.5 22H2.4l7.3-8.4L2 2h6.9l4.7 6.2L18.9 2zm-1.2 18h1.9L7.1 3.9H5.1L17.7 20z" />
    </svg>
  );
}

function ScrollItem({ progress, rest, exit, out, children, className = '', style }) {
  const [enter, leave] = out;
  const opacity = useTransform(progress, [enter, leave - 0.04, leave], [1, 1, 0]);
  const x = useTransform(progress, [enter, leave], [rest.x, exit.x]);
  const y = useTransform(progress, [enter, leave], [rest.y, exit.y]);
  const rotate = useTransform(progress, [enter, leave], [rest.r, exit.r]);
  const scale = useTransform(progress, [enter, leave], [1, 0.78]);

  return (
    <m.div
      style={{ x, y, rotate, opacity, scale, ...style }}
      className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
    >
      {children}
    </m.div>
  );
}

function FeedPhone({ progress, platform, size, image, z, ...motion }) {
  const s = SIZES[size];

  return (
    <ScrollItem progress={progress} {...motion} className="pointer-events-none" style={{ zIndex: z }}>
      <div
        className={`relative ${s.w} ${s.h} rounded-[1.35rem] border-[2.5px] border-white/12 bg-charcoal p-[3px] shadow-[0_28px_70px_-22px_rgba(0,0,0,0.75)]`}
      >
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[1.1rem] bg-[#141414]">
          <div className={`absolute left-1/2 top-1.5 z-10 ${s.notch} h-1 -translate-x-1/2 rounded-full bg-white/10`} />

          {image ? (
            <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <>
              <div className="absolute left-2 top-6 z-10 flex h-6 w-6 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/40">
                <PlatformGlyph platform={platform} className="h-3 w-3" />
              </div>
              <div className="flex flex-1 items-center justify-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/30">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </div>
              <div className="space-y-1.5 px-3 pb-3">
                <Skel className="h-1 w-full" />
                <Skel className="h-1 w-2/3" />
              </div>
            </>
          )}

          {/* empty side-action icons */}
          {!image && (
            <div className="absolute bottom-10 right-2 z-10 flex flex-col items-center gap-2 text-white/25">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" /></svg>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z" /></svg>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" /></svg>
            </div>
          )}
        </div>
      </div>
    </ScrollItem>
  );
}

function ChaosFloater({ progress, type, platform, ...motion }) {
  const floaterStyle = { zIndex: 10 };

  if (type === 'notification') {
    return (
      <ScrollItem progress={progress} {...motion} style={floaterStyle}>
        <div className="flex w-44 items-center gap-2.5 rounded-2xl border border-white/12 bg-charcoal/95 px-3 py-2.5 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.65)]">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/40">
            <PlatformGlyph platform={platform} className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1 space-y-1.5">
            <Skel className="h-1 w-3/4" />
            <Skel className="h-1 w-full" />
          </div>
          <span className="h-2 w-2 shrink-0 rounded-full bg-white/20" />
        </div>
      </ScrollItem>
    );
  }

  if (type === 'bell') {
    return (
      <ScrollItem progress={progress} {...motion} style={floaterStyle}>
        <div className="relative flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-charcoal/90 text-white/35 shadow-[0_12px_30px_-10px_rgba(0,0,0,0.6)]">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
          </svg>
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full border border-charcoal bg-white/25" />
        </div>
      </ScrollItem>
    );
  }

  if (type === 'heart') {
    return (
      <ScrollItem progress={progress} {...motion} style={floaterStyle}>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-charcoal/90 text-white/30 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.55)]">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
      </ScrollItem>
    );
  }

  if (type === 'mention') {
    return (
      <ScrollItem progress={progress} {...motion} style={floaterStyle}>
        <div className="flex h-8 w-28 items-center gap-2 rounded-full border border-white/12 bg-charcoal/90 px-3 shadow-[0_10px_24px_-10px_rgba(0,0,0,0.55)]">
          <span className="h-4 w-4 shrink-0 rounded-full border border-white/10 bg-white/5" />
          <Skel className="h-1 flex-1" />
        </div>
      </ScrollItem>
    );
  }

  if (type === 'live') {
    return (
      <ScrollItem progress={progress} {...motion} style={floaterStyle}>
        <div className="flex h-7 w-16 items-center justify-center gap-1.5 rounded-md border border-white/12 bg-charcoal/90">
          <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          <Skel className="h-1 w-8" />
        </div>
      </ScrollItem>
    );
  }

  if (type === 'pill') {
    return (
      <ScrollItem progress={progress} {...motion} style={floaterStyle}>
        <div className="flex h-7 w-20 items-center justify-center rounded-full border border-white/10 bg-charcoal/85 px-2">
          <Skel className="h-1 w-full" />
        </div>
      </ScrollItem>
    );
  }

  if (type === 'badge') {
    return (
      <ScrollItem progress={progress} {...motion} style={floaterStyle}>
        <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-charcoal/95 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.6)]">
          <Skel className="h-1 w-4" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-white/20" />
        </div>
      </ScrollItem>
    );
  }

  return null;
}

/* The static, reduced-motion (and SSR-safe) version: no pinning, no scrub. */
function ReclaimStatic() {
  return (
    <section className="relative z-10 mx-auto max-w-3xl px-6 py-28 text-center">
      <div className="relative mx-auto mb-10 h-28 w-28">
        <span className="absolute inset-0 rounded-full border border-charcoal/15 animate-breathe" />
        <span className="absolute inset-4 rounded-full border border-sage/40" />
      </div>
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-sage">
        Your life, your call
      </span>
      <h2 className="mt-4 font-display text-4xl font-light leading-[1.1] tracking-tight md:text-6xl">
        This is your life. Take it back.
      </h2>
      <p className="mx-auto mt-5 max-w-md text-lg text-muted">
        Every hour you don’t lose to the feed is an hour you get to live.
      </p>
    </section>
  );
}

const Reclaim = forwardRef(function Reclaim(_props, ref) {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });

  // Calm space opening up behind the falling feed.
  const calmScale = useTransform(scrollYProgress, [0.18, 0.88], [0.55, 1]);
  const calmOpacity = useTransform(scrollYProgress, [0.22, 0.62], [0, 1]);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);

  // Cards stay until "every hour…" appears, then clear out.
  const tilesLayerOpacity = useTransform(scrollYProgress, [0.56, 0.66], [1, 0]);
  const tilesLayerVisibility = useTransform(scrollYProgress, (p) => (p > 0.68 ? 'hidden' : 'visible'));

  // Three copy beats — tighter overall, l1 is a quick beat only.
  const l1 = useTransform(
    scrollYProgress,
    [0, 0.06, 0.10, 0.18, 0.22, 0.26],
    [0, 1, 1, 1, 1, 0]
  );
  const l1y = useTransform(scrollYProgress, [0.20, 0.26], [0, -24]);
  const l2 = useTransform(scrollYProgress, [0.24, 0.30, 0.48, 0.54], [0, 1, 1, 0]);
  const l2y = useTransform(scrollYProgress, [0.24, 0.30], [24, 0]);
  const l3 = useTransform(scrollYProgress, [0.52, 0.60, 0.72, 0.84, 0.94], [0, 1, 1, 0.35, 0]);
  const l3y = useTransform(scrollYProgress, [0.52, 0.60, 0.84, 0.94], [24, 0, -16, -48]);

  if (prefersReduced) {
    return (
      <section id="top" ref={ref} className="relative z-10 overflow-visible">
        <ReclaimStatic />
      </section>
    );
  }

  return (
    <section id="top" ref={ref} className="relative z-10 overflow-visible" style={{ height: '250vh' }}>
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-visible">
        {/* calm space that opens up */}
        <m.div
          style={{ scale: calmScale, opacity: calmOpacity, rotate: ringRotate }}
          className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <span className="block h-[34rem] w-[34rem] rounded-full border border-charcoal/10" />
          <span className="absolute left-1/2 top-1/2 block h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sage/25" />
          <span className="absolute left-1/2 top-1/2 block h-[10rem] w-[10rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-charcoal/10" />
        </m.div>

        {/* chaotic feed pile */}
        <m.div
          style={{ opacity: tilesLayerOpacity, visibility: tilesLayerVisibility }}
          className="pointer-events-none absolute inset-0 z-0 overflow-visible"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            {PHONES.map((phone, i) => (
              <FeedPhone key={`phone-${i}`} progress={scrollYProgress} {...phone} />
            ))}
            {FLOATERS.map((floater, i) => (
              <ChaosFloater key={`floater-${i}`} progress={scrollYProgress} {...floater} />
            ))}
          </div>
        </m.div>

        {/* copy beats */}
        <div className="relative z-20 mx-auto h-56 w-full max-w-3xl px-6 md:h-72">
          <m.p
            style={{ opacity: l1, y: l1y }}
            className="absolute inset-0 flex items-center justify-center text-center font-display text-3xl font-light leading-snug tracking-tight text-charcoal md:text-4xl"
          >
            The feed is engineered to keep you here.
          </m.p>
          <m.h2
            style={{ opacity: l2, y: l2y }}
            className="absolute inset-0 flex items-center justify-center text-center font-display text-5xl font-light leading-[1.05] tracking-tight text-charcoal md:text-7xl"
          >
            <span>
              This is your life.
              <br />
              Take it back.
            </span>
          </m.h2>
          <m.p
            style={{ opacity: l3, y: l3y }}
            className="absolute inset-0 flex items-center justify-center px-4"
          >
            <span className="text-center font-display text-3xl font-light leading-snug tracking-tight text-charcoal md:text-5xl">
              Every hour you don’t lose is an hour you get to{' '}
              <span className="italic text-sage">live</span>.
            </span>
          </m.p>
        </div>
      </div>
    </section>
  );
});

Reclaim.displayName = 'Reclaim';

export default Reclaim;

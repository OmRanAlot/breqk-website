# Break — landing & waitlist site

A minimal, single-page React site for **Break**, the on-device Android app that
interrupts mindless scrolling. Built with **Vite + React + Tailwind CSS**.
Matches the app's "Tether" light palette (charcoal on off-white) and recreates
the signature breathing-ring delay overlay as the hero.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs static files to /dist
npm run preview    # preview the production build
```

## Deploy (it's a static site — deploy anywhere)

- **Vercel:** `npm i -g vercel && vercel` — or import the repo, framework auto-detects as Vite.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages / Cloudflare Pages / S3:** upload the contents of `dist/`.

No server or environment variables required.

## Editing content

Everything you'll want to change lives at the **top of `src/App.jsx`**:

### 1. Images — `IMAGES` object
Drop files into `/public`, then set the path (leading slash):

```js
const IMAGES = {
  screenHome:      '/screens/home.png',
  screenOverlay:   '/screens/overlay.png',
  screenCustomize: '/screens/customize.png',
};
```
Any slot left `null` shows a labeled placeholder, so the layout never breaks.
Phone screenshots look best at a **9:19.5** ratio (e.g. 1080×2340).

### 2. Links & copy — `CONFIG` object

```js
const CONFIG = {
  waitlistEndpoint: '',                  // see below
  githubUrl:        'https://github.com/you/Break',
  contactEmail:     'hello@Break.app',
  twitterUrl:       '#',
  tiktokUrl:        '#',
};
```

### 3. Wire up the waitlist form
The form works in **demo mode** out of the box (shows success without sending).
To capture real emails, paste an endpoint into `CONFIG.waitlistEndpoint`:

1. Create a free form at [formspree.io](https://formspree.io) (or any service that
   accepts a `POST` with an `email` field).
2. Paste the endpoint URL, e.g. `https://formspree.io/f/abcdwxyz`.

That's it — submissions will POST `{ "email": "..." }` as JSON.

### Other quick edits
- **Feature cards, steps, FAQ:** the `features`, `steps`, and `faqs` arrays inside
  the `App()` component.
- **Colors / fonts / animations:** `tailwind.config.js` (`bg`, `charcoal`, `sage`,
  `seafoam`, and the `ripple` / `breathe` keyframes).

## Notes
- Break is **Android-only** for now; the copy says so in several places.
- Fully responsive, accessible labels on inputs, no tracking scripts.

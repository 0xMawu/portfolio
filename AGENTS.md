## Portfolio architecture
- All page content lives in `src/lib/portfolio.ts`, a browser-safe data module. Verify stack labels
  against repository dependencies rather than inferring frameworks from appearance.
- One shared animation hook (`src/hooks/use-rail.ts`) drives the toolkit rail (elapsed-time movement,
  pauses, reduced motion). Projects stay a static grid grouped by category; a moving project rail
  was rejected.
- The CV is a plain file in `public/`. `CvDownload` fetches the PDF up front so the click can save it
  from memory, and falls back to an external link if the file can't be loaded.
- Experience timeline progress comes from motion's `useScroll`, exposed to CSS as the `--progress`
  variable, so the styling stays in `styles.css`.
- Honour `prefers-reduced-motion` in every animation (`useReducedMotion` from `motion/react`).

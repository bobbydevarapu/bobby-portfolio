# Project conventions

- Portfolio text and structured data are maintained in `src/content/portfolio.ts`. Keep components free of duplicated portfolio copy.
- Design tokens, colors, typography, frame width, and easing live in `src/styles.css`.
- Entrance animations use `data-reveal` with a no-JavaScript-visible fallback. Use Motion for scroll-linked or interactive effects.
- Page sections are separate components in `src/components/portfolio/`, wrapped with `Frame` and separated by `Divider`.
- Show project source, demo, and credential links only when verified.
- Keep the decorative hero SVG deterministic across server and client rendering to avoid hydration mismatches.
- Respect reduced-motion preferences and test responsive layouts.

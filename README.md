# 80 Years of Azaadi — Independence Day Landing Page

A single-page, animated tribute site marking India's 80th Independence Day (15 August 2026). Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step.

## Live sections

| Section | What it does |
|---|---|
| **Hero** | Fullscreen intro with a saffron-to-green dawn gradient, a rotating 24-spoke Ashoka Chakra, drifting kite illustrations, and a tricolor-gradient headline treatment on "Azaadi" |
| **Timeline** | "The Long Road" — five key milestones from 1857 to 1947 |
| **Quotes** | Auto-advancing carousel of quotes from Gandhi, Nehru, Bose, and Bhagat Singh, with clickable dot navigation |
| **Footer** | Simple sign-off with a spinning chakra mark |

## Files

```
├── index.html          # Page markup
├── independence.css    # All styling, animations, responsive rules
├── independence.js     # Chakra spoke drawing + quote carousel logic
└── README.md
```

## Running it

No build tools needed. Just open `index.html` in a browser, or serve the folder locally:

```bash
npx serve .
```

## Tech notes

- **Fonts:** Fraunces (display), Work Sans (body), IBM Plex Mono (labels/dates) — loaded via Google Fonts
- **Chakra spokes:** drawn at runtime in `independence.js` (24 lines via `<line>` elements) rather than hardcoded in the SVG
- **Quote carousel:** auto-rotates every 5s, resets its timer on manual dot clicks
- **Accessibility:** respects `prefers-reduced-motion` globally (all animations/transitions collapse to near-instant)
- **Responsive:** mobile breakpoint at 640px

## Customizing

- **Colors:** all theme colors are CSS custom properties at the top of `independence.css` (`--saffron`, `--green`, `--navy`, etc.) — change once, updates everywhere
- **Timeline events:** edit the `.tl-item` blocks in `index.html`
- **Quotes:** add/remove `<blockquote class="quote">` elements — the carousel and dots generate automatically from however many are present

---
Made by [Storymint Studio](https://instagram.com/storymint.studio)

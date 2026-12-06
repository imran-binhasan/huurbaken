# Huurbaken — Direct Buyer of Rented Real Estate in Germany

Official bilingual (`EN` / `NL`) web application for **Huurbaken**, a German principal real-estate buyer acquiring rented homes, apartments, and multi-family buildings directly from their owners.

## Brand Identity

### Logo & Favicon Assets
- Primary logo: [`public/logo.svg`](public/logo.svg)
- One-color (`currentColor`) logo: [`public/logo-mono.svg`](public/logo-mono.svg)
- Reversed logo: [`public/logo-reversed.svg`](public/logo-reversed.svg)
- Favicon: [`public/favicon.svg`](public/favicon.svg)

### Color Palette
| Token | Hex | Role |
| --- | --- | --- |
| Primary Accent | `#1E3A2F` | Deep Architectural Pine — primary CTAs, metrics, active indicators |
| Accent Hover | `#152921` | Hover state for primary buttons |
| Primary Ink | `#1B1B1B` | Headings, wordmark, primary text |
| Secondary Ink | `#5C5B57` | Warm slate-stone body copy and metadata |
| Warm Surface | `#F5F4F0` | Architectural limestone cards, desk panels, and footer |
| Subtle Border | `#E6E3DC` | Hairline dividers and form/accordion borders |
| Canvas | `#FFFFFF` | Primary page background |

### Typography
- **Display & Headings**: `Manrope` (`500`, `600`, `700`) via `next/font/google`
- **Body & UI**: `IBM Plex Sans` (`400`, `500`, `600`) via `next/font/google`

## Routes & Features
- `/` — Conversion landing page with hero CTAs, key metrics, desktop scroll-triggered property showcase, advantages, asset gallery, interactive FAQ, and owner valuation form.
- `/about` — Company overview, 3-step direct acquisition workflow, and German target regions.
- `/contact` — Dedicated confidential valuation request page and German acquisition desk details.
- `/imprint`, `/privacy`, `/terms` — Dedicated bilingual legal pages.
- **Bilingual Switcher (`EN` / `NL`)** — Persistent across all routes via `LocaleProvider` with UK and Netherlands SVG flags in the header.

## Development

```bash
npm install
npm run dev
```

Production check:

```bash
npx tsc --noEmit && npm run lint && npm run build
```

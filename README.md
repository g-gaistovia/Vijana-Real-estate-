# Vijana Real Estate — Website

Premium, conversion-focused real estate website for Vijana Real Estate (Tanzania), built with Next.js 15, TypeScript, Tailwind CSS and Framer Motion.

## Features

- Bilingual (English / Kiswahili) with a navbar language switcher — every heading, button and form label translates instantly, preference saved in the browser.
- "Property Passport" cards: a signature design motif using a verification stamp and a perforated ticket-stub divider, tying every listing back to the brand's core promise of verified documents.
- Hero section with drone-style background, trust indicators and three primary CTAs (View Properties, Book Site Visit, WhatsApp).
- Featured Properties grid with live WhatsApp enquiry links pre-filled with the property reference code.
- Limited Time Offer section with a real countdown timer (resets to end of current month) and discounted listing cards.
- Site Visit section: feature breakdown (transport, guidance, verification, documentation), photo gallery and a booking form that opens WhatsApp with the visitor's details pre-filled.
- Why Choose Us, animated statistics counters, testimonial carousel, interactive Tanzania region map, filterable gallery, About section, contact section with embedded Google Map and lead form, and a full footer with newsletter signup.
- Floating WhatsApp button on every page.
- Mobile-first, responsive, with visible keyboard focus states and `prefers-reduced-motion` support.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  components/        All UI sections (Navbar, Hero, FeaturedProperties, ...)
  lib/
    translations.ts   EN/SW copy for every section
    data.ts           Property, testimonial, gallery and map data
    site-config.ts     Phone numbers, WhatsApp link, address, Instagram
    language-context.tsx  React context for the language switcher
  globals.css         Design tokens, ledger/passport motif styles
  layout.tsx
  page.tsx
tailwind.config.js    Colour palette, fonts, shadows, animations
```

## Editing content

- **Copy / translations** — edit `app/lib/translations.ts`. Both `en` and `sw` objects must stay in sync (same keys).
- **Properties, offers, testimonials, gallery, map regions** — edit `app/lib/data.ts`.
- **Contact details, WhatsApp number, address, Instagram link** — edit `app/lib/site-config.ts`.
- **Colours / fonts** — edit `tailwind.config.js` (`navy`, `gold`, `mist` palettes) and the font imports in `app/layout.tsx`.

## Images

Property and gallery images currently use Unsplash placeholders. Replace the `image` URLs in `app/lib/data.ts` and the hero/about images in `app/components/Hero.tsx` and `app/components/About.tsx` with real photos of Vijana Real Estate properties and site visits for best conversion results.

## Deployment

This is a standard Next.js 15 App Router project — deploy to Vercel, Netlify, or any Node host with `npm run build && npm run start`.

# Maison Velour — Quiet Luxury Salon

A portfolio website for **Maison Velour**, a fictional premium salon in Indiranagar, Bengaluru.
Built to show editorial visual design, motion and careful frontend engineering.

> This is a frontend demonstration. The booking flow does not create real appointments,
> and the testimonials are clearly labelled demo content.

## Stack

- **Next.js 16** (App Router) · **React 19** · **TypeScript** (strict)
- **Tailwind CSS v4** — design tokens in `src/app/globals.css`
- **Motion** for animation · **Lenis** for smooth scrolling · **Lucide** icons
- `next/font` (Fraunces + Manrope) and `next/image` (blur placeholders, responsive sizes)
- No backend: all content lives in typed files in `src/data`

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (all pages are static)
npm run lint
npm run typecheck
```

## Project structure

```
src/
├─ app/              Routes: / services team gallery book contact about (+ layout, template, 404)
├─ components/
│  ├─ layout/        Header, MobileMenu, Intro, Footer
│  ├─ motion/        Reveal, LineReveal, CurtainImage, WordsReveal, Magnetic, SmoothScroll, Cursor
│  ├─ ui/            Button, LinkArrow, PageHeader, SectionLabel, Monogram, Wordmark
│  ├─ home/          Homepage sections
│  ├─ services/      ServiceMenu (+ URL-aware wrapper)
│  ├─ team/          MemberProfile
│  ├─ gallery/       GalleryGrid, Lightbox
│  ├─ booking/       BookingFlow, bookingState (reducer), Steps, Option, Summary, Stepper, Confirmation
│  └─ contact/       HoursTable, IllustratedMap
├─ data/             services, stylists, gallery, testimonials, salon details, images
├─ lib/              format, availability (demo slots), validation, useDialog, intro, motion
└─ types/            Shared TypeScript types
```

## Highlights

- **Editorial motion** — headlines rise line by line, images reveal with a curtain wipe, page changes use a lifting curtain.
  Every animation is disabled for users who prefer reduced motion.
- **Booking flow** — four steps with live summary, deep links (`/book?service=balayage&stylist=kabir`),
  artist filtering by skill, demo availability that respects opening hours and service length, and accessible validation.
- **Accessibility** — semantic landmarks, skip link, focus management between steps, focus-trapped dialogs,
  real radio inputs for every choice, labelled form errors, and WCAG AA colour contrast.
- **Performance** — every page is statically rendered; images are imported for automatic sizing and blur placeholders.

## Credits

Photography from [Unsplash](https://unsplash.com) (Unsplash License) and owner-supplied images.
Bridal, makeup and hair photos supplied by the site owner — confirm usage rights before publishing.
All names, reviews, phone numbers and the salon itself are fictional.

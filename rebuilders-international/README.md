# Rebuilders International

React + Vite + Tailwind starter (mock data, no backend yet).

## Run
```
npm install
npm run dev
```

## Where things live
- `tailwind.config.js` - brand colors (black, purple, pink, white) and fonts. Only place to change them.
- `src/lib/siteConfig.js` - WhatsApp, phone, hours, **Calendly links (placeholders)**, social links (placeholders), **static payment details (placeholders)**.
- `src/lib/mockData.js` - mock programs, consultations, counseling, books, blog posts, stats, banner rules.
- `src/context/` - AuthContext (mock login) and ContentContext (in-memory blog + banners).
- `src/hooks/` - `useAuth`, `useContent`, `useCalendly`. Swap these for real API calls when the backend is built.
- `src/pages/` - Home, WhatWeDo (Programs / Consultations / Counseling sections), Books, Blog, BlogPost, About, Contact, Login, Dashboard.
- `src/components/` - Navbar, Footer, AdBanner, Reveal/Parallax (scroll animation), Button (bouncy), cards, PaymentInfo.

## Connecting the backend later
- Auth: replace the bodies of `login`, `register`, `logout` in `AuthContext.jsx` (marked TODO).
- Dashboard blog/banners: replace the state functions in `ContentContext.jsx` with API calls.
- Contact form: see the TODO in `pages/Contact.jsx`.

## Ad banners
Floating banner is 6:1 (recommended 1800x300px), PNG/JPG/WebP, max 2MB. The dashboard rejects other shapes.

## Images
All placeholder photos are Unsplash links listed in `src/lib/images.js`. To use your own, drop files in `public/images/` and point the entries there (e.g. `coach: "/images/doris.jpg"`). Photos that fail to load fall back to a solid colour.

## Style rules
Sharp corners everywhere and solid colours only (no gradients). Colors live in `tailwind.config.js`.

## Dashboard (`/dashboard`)

A standalone admin area with its own sidebar and top bar (no public navbar or footer), plus "Back to website" and "Log out".

- Programs, Consultations, Counseling topics, Books, Blog posts and Testimonials: add, edit, delete, search. Driven by `src/pages/dashboard/resources.js`, so a new managed list is a config entry.
- Ad banners: upload (6:1, min 900px wide, max 2MB, PNG/JPG/WebP), one live at a time.
- Site settings: contact details, hours, Calendly links, social links, counseling details and payment instructions.
- All content lives in `src/context/ContentContext.jsx`, seeded from `src/lib/mockData.js` and `src/lib/siteConfig.js`, and is saved in the browser's localStorage (key `rebuilders-content-v2`) until a backend is connected. "Reset everything" in Site settings restores the samples.
- About Us, services, audiences, stats and values are not dashboard-editable.

## Layout notes

- `src/components/CardRow.jsx`: card groups swipe horizontally one by one on phones and become a grid from `md` up.
- Colour rule: pink is only for primary CTA buttons, highlights and hover accents. Text is black, white or purple.

# Siravi Engineering website — industrial premium edition

A responsive Next.js homepage for Siravi Engineering, a Bengaluru-based residential stainless steel kitchen and wardrobe design, supply and installation business.

## Design direction
- Industrial premium palette: near-black, graphite, steel grey and silver.
- Custom geometric SE monogram, with SIRAVI / ENGINEERING wordmark.
- Image-led hero, kitchen and wardrobe offerings, material story, project placeholders, process, about and enquiry sections.
- Responsive navigation and layouts for desktop, tablet and mobile.

## Run locally

Requirements: Node.js 18.17+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Before publishing

1. Replace the temporary Unsplash image URLs in `app/page.tsx` with Siravi's own approved project photographs. The current photographs are placeholders and must not be presented as completed Siravi projects.
2. Update `src/site-config.ts` with the verified business email, public phone number, WhatsApp number (digits only, including country code) and Instagram URL.
3. Connect the enquiry form to a form provider or server-side email service. At present it validates the fields and opens a prepared email only when an email address is configured; it does not store submissions.
4. Review all company claims and service descriptions for accuracy.
5. Add the final domain and configure deployment, metadata and analytics.

## Main files
- `app/page.tsx` — homepage content and interactions.
- `app/globals.css` — responsive design system and styles.
- `app/layout.tsx` — page metadata and app layout.
- `src/site-config.ts` — business contact configuration.
- `public/siravi-mark.svg` — favicon / SE brand mark.

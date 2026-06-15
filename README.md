# GoLux Japan — Landing Page

A conversion-focused landing page (LP) for **GoLux Japan**, an inbound (訪日)
tourism and private tour-guide business. The goal of this page is **customer
acquisition**: turn visitors into trip inquiries and bookings.

It's a single static page — no build step, no dependencies — so it can be
hosted anywhere (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any web
host) in minutes.

Design and trust-signal structure are modeled on
[GuideMe Japan](https://www.guidemejapan.com/ja/) (cities / guides / rating /
travelers stat bar, premium styling, clear CTAs), adapted to GoLux.

## Structure

```
index.html            # The landing page (all content/sections)
assets/css/styles.css # Styles (premium dark + gold theme, fully responsive)
assets/js/i18n.js      # Bilingual EN/JA dictionary + language switcher
assets/js/main.js      # Mobile nav, footer year, lead-form handling
```

## Languages (EN / 日本語)

The page is bilingual. English is the default (inbound travelers); a switch in
the header toggles to Japanese. No build step — translation happens client-side:

- English text lives inline in `index.html`.
- Japanese translations live in `assets/js/i18n.js` (edit them there).
- The choice is remembered (localStorage) and can be forced with `?lang=ja`
  or `?lang=en` in the URL.

To add or change Japanese copy, edit the `I18N.ja` object in `assets/js/i18n.js`
— keys match the `data-i18n="…"` attributes in the HTML.

> **Note on stats & reviews:** the numbers in the stats bar (5 cities, 50+
> guides, 4.9★, 1,200+ travelers) and the guest reviews are **placeholders** —
> replace them with GoLux's real figures before going live. Do not claim
> third-party awards GoLux hasn't actually received.

## Page sections (designed for conversion)

1. **Hero** — clear value proposition + primary call-to-action
2. **Trust bar** — licensed guides, free cancellation, no hidden fees
3. **Signature tours** — 3 customizable starter packages with prices
4. **Why GoLux** — key benefits (English guides, private, comfort, support)
5. **How it works** — simple 3-step process to reduce friction
6. **Reviews** — social proof from past guests
7. **FAQ** — answers the top objections (price, customization, language…)
8. **Lead form** — the main conversion point, plus a sticky mobile CTA

## View it locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Connect the inquiry form (important)

Out of the box, the form **falls back to opening the visitor's email client**
pre-addressed to `japan@goluxjapan.com`, so no leads are lost even before you
set up a backend.

To collect submissions automatically (recommended), wire up a form service:

1. Create a free form endpoint (e.g. [Formspree](https://formspree.io)).
2. In `index.html`, replace the form `action`:
   ```html
   <form ... action="https://formspree.io/f/your-form-id" method="POST">
   ```
   with your real endpoint ID.

The JavaScript automatically detects when a real endpoint is set and switches
to a smooth in-page submit with a success message.

## Customize

- **Copy / prices / tours:** edit the text directly in `index.html`.
- **Colors / fonts:** edit the CSS variables at the top of `assets/css/styles.css`.
- **Photos:** the tour cards and hero currently use lightweight CSS gradients as
  placeholders. Replace them with real photos for a big conversion boost — set a
  `background-image` on `.hero` and the `.card-media-*` classes.

## Suggested next steps to grow sales

- Add real, high-quality tour photography (single biggest visual lift).
- Set up the Formspree (or similar) endpoint so inquiries are captured.
- Add Google Analytics / Tag Manager to measure traffic and conversions.
- Add a Japanese-language version for domestic/agency traffic.
- Publish SEO content (city guides, "best of" articles) to drive organic traffic.

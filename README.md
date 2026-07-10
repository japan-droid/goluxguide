# GoLux Japan — Landing Page

A conversion-focused landing page (LP) for **GoLux Japan**, a full-service
**inbound land operator (DMC)** in Japan — arranging guides, interpreters,
private transport, hotels and signature experiences nationwide. The goal of
this page is **lead generation**: turn visitors into inquiries and quote
requests.

It's a single static page — no build step, no dependencies — so it can be
hosted anywhere (GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any web
host) in minutes.

Layout and trust-signal structure are modeled on
[GuideMe Japan](https://www.guidemejapan.com/ja/) (stat bar, premium styling,
clear CTAs), adapted to GoLux's land-operator positioning.

## Real facts reflected in the copy

- Mission: **「日本という舞台で、心に残る物語を」** (Unforgettable stories, on the stage of Japan)
- Business: **land operator** — ground handling of guides, vehicles, hotels, etc.
- Coverage: **nationwide** across Japan
- Network: **1,700 registered guides** nationwide
- Track record: **pavilion interpreter arrangements for Expo 2025 Osaka**
- Flagship experience: **sushi-making class with a Michelin-starred chef** (from GetYourGuide)
- Contact: **japan@goluxjapan.com**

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

> **Still to replace before going live:** the **guest reviews** are
> placeholders (GoLux's live site couldn't be auto-fetched). Swap in real
> testimonials, and add a rating / volume figure to the stats bar if you have
> one. The stats shown (1,700 guides, nationwide, Expo 2025, one-stop) are
> based on facts you provided.

## Page sections (designed for lead generation)

1. **Hero** — mission-led value proposition + primary call-to-action
2. **Stats bar** — 1,700 guides · nationwide · Expo 2025 · one-stop
3. **Trust bar** — nationwide network, single contact, EN/JA, customizable
4. **Services** — Land operation · Guides & interpreters · Signature experiences
5. **Why GoLux** — guide network, one-stop handling, proven track record, bespoke
6. **How it works** — simple 3-step process to reduce friction
7. **Reviews** — social proof (placeholder testimonials)
8. **FAQ** — answers the top questions (what a land operator does, coverage, MICE…)
9. **Lead form** — the main conversion point, plus a sticky mobile CTA

## View it locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publish (GitHub Pages)

A workflow at `.github/workflows/deploy-pages.yml` auto-deploys the site on
every push to `main`. **One-time setup:** in the repository, go to
**Settings → Pages → Build and deployment → Source** and choose
**"GitHub Actions"**. After the next push to `main`, the site is live at
`https://<owner>.github.io/<repo>/` (a custom domain can be set there too).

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

- **English copy:** edit the text directly in `index.html`.
- **Japanese copy:** edit the `I18N.ja` object in `assets/js/i18n.js`.
- **Colors / fonts:** edit the CSS variables at the top of `assets/css/styles.css`.
- **Photos:** the service cards and hero currently use lightweight CSS gradients
  as placeholders. Replace them with real photos for a big conversion boost — set
  a `background-image` on `.hero` and the `.card-media-*` classes.

## Suggested next steps to grow sales

- Add real photography (guides at work, vehicles, the Michelin sushi experience).
- Replace placeholder reviews with real testimonials from GoLux's site/GetYourGuide.
- Set up the Formspree (or similar) endpoint so inquiries are captured.
- Add Google Analytics / Tag Manager to measure traffic and conversions.
- Publish SEO content (destination & experience pages) to drive organic traffic.

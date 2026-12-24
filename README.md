# TOKOFILE — Agency Kit × Studio Edition

A ready-to-run TOKOFILE marketing website that combines:

- the **conversion-oriented structure** of `pinak3748/agency-kit-site`
- the **editorial typography, spacious composition, full-screen navigation, and motion feel** of `chrhi/studio`
- an original TOKOFILE visual system and original implementation suitable for commercial customization

## Stack

- Next.js 15
- React 19
- Framer Motion
- Lucide icons
- Custom CSS (no heavy UI framework required)

## Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Framework preset: **Next.js**.
4. No special environment variables are required for the current demo.
5. Deploy.

## Important production edits

Edit `data/site.js`:

- `contactEmail`
- headline / description
- services
- projects

The contact form is intentionally frontend-only in this package. Before a real launch, connect it to your preferred endpoint such as:

- Resend / custom API route
- Formspree
- EmailJS
- your own CRM/backend

## Project structure

```text
app/
  about/
  contact/
  services/
  work/
  globals.css
  layout.js
  page.js

components/
  ContactForm.js
  FadeIn.js
  Hero.js
  PageIntro.js
  Process.js
  ProjectVisual.js
  Proof.js
  SelectedWork.js
  Services.js
  SiteShell.js

data/
  site.js
```

## Design direction

The project intentionally avoids generic SaaS gradients and overloaded card layouts.

Core visual rules:

- warm off-white editorial surface
- neutral black sections
- cobalt accent used sparingly
- oversized typography
- large project showcases
- motion only where it improves hierarchy
- minimal dependencies
- responsive from mobile to large desktop

See `SOURCE-NOTES.md` for source/licensing notes.

## Product catalog update — 26 Sep 2026

The site now uses a **software-first** storefront structure:

- `/products` searchable/filterable TOKOFILE catalog
- Ready Software appears immediately after the homepage hero
- Software/automation products get priority over templates, source-code libraries, music, and services
- Shopee links are used when a public listing URL could be verified
- Product visuals are generated with the TOKOFILE design system; no Shopee image hotlinking is required

The Shopee storefront currently reports **60 products**. Shopee's public crawler does not expose all 60 listing titles at once, so `data/catalog.js` contains the publicly discoverable / verified listings plus active TOKOFILE software products. Keep `shopMeta.storeUrl` as the live source of truth for marketplace availability and update `data/catalog.js` whenever you add or retire a listing.

### Manage products

Edit:

```text
data/catalog.js
```

Each item supports:

```js
{
  id,
  name,
  short,
  category,
  badge,
  featured,
  price,
  description,
  tags,
  url,
  action
}
```

Set `featured: true` on the software you want emphasized on the homepage.


## Free Starter Pack

Route `/free` delivers 10 dependency-free source-code starter products. Individual download ZIPs live in `public/freebies/`, and editable source folders live in `free-products-src/`. All ten are released under MIT license.


## Mastery links + Cute Free Lab

Homepage now includes three external link cards:

- Digital Product Mastery
- Generate Cashflow Unlimited
- Mastery Digital Sales

Their destinations live in `data/masteryLinks.js`. Current defaults open a TOKOFILE Shopee storefront search for each phrase; replace `url` with the final course/product URL whenever available.

The Free Lab also includes six intentionally limited cute apps:

- Mood Buddy
- Tiny Habit Pet
- Water Buddy
- Lunch Lottery
- Compliment Button
- One-Line Journal

Each mini app has its own downloadable ZIP in `public/freebies/` and editable source under `free-products-src/`.

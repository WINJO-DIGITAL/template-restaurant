# template-restaurant — Independent Restaurant & Gastropub Website Template

A WINJO Digital template for independent restaurants and gastropubs. Static HTML, CSS and vanilla JavaScript — no build step.

**Live preview:** https://template-restaurant.vercel.app

> Everything on the demo is example data ("The Harbour Kitchen & Grill", Lytham St Annes). The phone number 01253 496010 and WhatsApp 07700 900110 are Ofcom drama/demo numbers.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you need to edit for a new client.** Business details, colours, fonts, hours, menu, booking sittings, highlights, reviews, FAQ and feature switches. |
| `index.html` | Page structure. Text marked `data-bind` is filled from the config. |
| `styles.css` | Design, using CSS variables (`--ink`, `--cream`, `--copper`, fonts) set from the config. |
| `app.js` | Renders everything from the config. You shouldn't need to change it. |
| `vercel.json` | Static hosting settings and basic security headers. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search and AI-answer engine files. Update the domain when a client goes live on their own domain. |
| `assets/` | SVG favicon and social share image. All artwork on the site is inline SVG, so there are no photos to break. |

## Setting up a new client

1. Use this repo as a GitHub template (or copy the folder).
2. Open `site-config.js` and change:
   - `business` — name, address, phone, WhatsApp, email, social links, `siteUrl`
   - `theme` — colours and fonts (defaults: burgundy-espresso `#1E1210`, parchment cream `#FAF6F0`, copper `#B85D3B`; Playfair Display + DM Sans)
   - `hours` — opening times per day (`null` = closed). The "Open now" badge and booking slots use these, in UK time.
   - `menu` — categories, dishes, prices and dietary tags (`V`, `VG`, `GF`)
   - `booking` — guest limits, sittings and time slots, occasions
   - `highlights`, `reviews`, `faq`, `location`
   - `features` — set any section to `false` to hide it
   - `templateNotice.show` — set to `false` to remove the preview banner
3. Update the `<title>`, meta description and canonical URL in `index.html`, plus the domain in `robots.txt`, `sitemap.xml` and `llms.txt`.
4. Preview locally: `python3 -m http.server 8000` and open http://localhost:8000
5. Deploy to Vercel.

## Features

- Editorial hero with live opening-status badge, "Book a Table" and "View Menu" buttons
- Filterable menu: tabs (Starters / Mains / Sunday Roast / Desserts / Drinks) and dietary chips (All / Vegetarian / Vegan / Gluten-Free). Vegetarian includes vegan dishes. Keyboard accessible tabs.
- Table reservation widget: guests → date (closed days blocked) → sitting time (Lunch / Early Evening / Dinner, past and out-of-hours slots disabled) → occasion & dietary notes → contact details → on-screen confirmation with an optional WhatsApp booking request
- Sunday roast & private dining highlights, opening hours & location card, guest reviews, FAQ accordion
- Sticky mobile bar: Call / Menu / Book a Table
- JSON-LD `Restaurant` + `FAQPage` structured data generated from the config

## Note on bookings

The booking form is front-end only: it shows a confirmation and can open WhatsApp with the request pre-filled. It does not send or store anything. To receive bookings by email or in a database, connect the form to a backend (for example a Vercel function) when a client goes live.

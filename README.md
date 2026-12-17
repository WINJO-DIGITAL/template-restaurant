# template-restaurant — Independent Restaurant & Gastropub Website Template

A WINJO Digital template for independent restaurants and gastropubs. Static HTML, CSS and vanilla JavaScript, plus one small serverless function for booking emails — no build step.

**Live preview:** https://template-restaurant-nu.vercel.app

> Everything on the demo is example data ("The Harbour Kitchen & Grill", Lytham St Annes). The phone number 01253 496010 and WhatsApp 07700 900110 are Ofcom drama/demo numbers.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you need to edit for a new client.** Business details, colours, fonts, photos, hours, menu, booking sittings, highlights, reviews, FAQ and feature switches. |
| `index.html` | Page structure. Text marked `data-bind` is filled from the config. |
| `styles.css` | Design, using CSS variables (`--ink`, `--cream`, `--copper`, fonts) set from the config. |
| `app.js` | Renders everything from the config and sends booking requests to `/api/enquiry`. You shouldn't need to change it. |
| `api/enquiry.js` | Vercel Serverless Function that emails table booking requests through Resend. |
| `vercel.json` | Static hosting settings and basic security headers. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search and AI-answer engine files. Update the domain when a client goes live on their own domain. |
| `og-image.png` | 1200×630 social share image. |
| `assets/favicon.svg` | Browser tab icon. |
| `assets/images/` | Example photos (hero, Sunday roast, private dining, bar). Replace with the client's own photos. |

### Example photo credits
- Dining room, plated dish and cocktails: Unsplash (Unsplash License).
- Sunday roast: "Sunday Roast Beef Dinner Great Easton Essex lighter" by Acabashi, via Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0).

## Setting up a new client

1. Use this repo as a GitHub template (or copy the folder).
2. Open `site-config.js` and change:
   - `business` — name, address, phone, WhatsApp, email, social links, `siteUrl`
   - `theme` — colours and fonts (defaults: burgundy-espresso `#1E1210`, parchment cream `#FAF6F0`, copper `#B85D3B`; Playfair Display + DM Sans)
   - Photos — `hero.image`, `highlights[].image`, `location.image` (paths such as `/assets/images/...`). Leave an image out to fall back to the illustrated artwork.
   - `hours` — opening times per day (`null` = closed). The "Open now" badge and booking slots use these, in UK time.
   - `menu` — categories, dishes, prices and dietary tags (`V`, `VG`, `GF`)
   - `booking` — guest limits, sittings and time slots, occasions
   - `highlights`, `reviews`, `faq`, `location`
   - `features` — set any section to `false` to hide it
   - `templateNotice.show` — set to `false` to remove the preview banner
3. Update the `<title>`, meta description and canonical URL in `index.html`, plus the domain in `robots.txt`, `sitemap.xml` and `llms.txt`. Replace `og-image.png` with a client-branded 1200×630 image if needed.
4. Add the email environment variables below (optional — without them the form runs in demo mode).
5. Preview locally: `npx vercel dev` (runs the API function too) or `python3 -m http.server 8000` for the pages only.
6. Deploy to Vercel.

## Booking emails (Resend)

The table booking form POSTs the request to `/api/enquiry`, which sends an email through [Resend](https://resend.com). Set these in Vercel → Project → Settings → Environment Variables:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, for live email | Your Resend API key |
| `ENQUIRY_TO_EMAIL` | Yes, for live email | Inbox that receives booking requests (comma-separate for several) |
| `ENQUIRY_FROM_EMAIL` | No | Sender, e.g. `Bookings <bookings@yourdomain.co.uk>`. The domain must be verified in Resend. Defaults to `Website Bookings <beth.t@example.com>`. |

If `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is missing, the endpoint runs in **demo mode** and returns HTTP 200 `{ ok: true, mode: "demo" }` without sending anything. The confirmation screen tells visitors it's a preview. A hidden honeypot field (`_hp`) filters basic spam bots, and the function validates name, phone, email, guests, date and time.

WhatsApp and Call options stay available alongside the form.

## Features

- Editorial hero with photo, live opening-status badge, "Book a Table" and "View Menu" buttons
- Filterable menu: tabs (Starters / Mains / Sunday Roast / Desserts / Drinks) and dietary chips (All / Vegetarian / Vegan / Gluten-Free). Vegetarian includes vegan dishes. Keyboard accessible tabs.
- Table reservation widget: guests → date (closed days blocked) → sitting time (Lunch / Early Evening / Dinner, past and out-of-hours slots disabled) → occasion & dietary notes → contact details → confirmation, with email delivery via Resend and an optional WhatsApp booking request
- Sunday roast & private dining highlights with photos, opening hours & location card, guest reviews, FAQ accordion
- Sticky mobile bar: Call / Menu / Book a Table
- JSON-LD `Restaurant` + `FAQPage` structured data generated from the config

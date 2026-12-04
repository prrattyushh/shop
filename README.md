# Allied Electrical & Gift Centre — Digital Business Card & Catalog

A photograph-led, editorial one-pager for **Allied Electrical & Gift Centre**, NH-5, Shoghi, Shimla (H.P.). It opens when someone taps the shop's **NFC tag**: a digital business card (tap-to-call, WhatsApp, save contact) and a product catalogue in one.

Designed as a *place* page — warm paper ground, ink serif type, square edges, hairline rules, real photographs — in the spirit of figma.com-grade editorial sites. No dark-tech effects, no gradient text, no scroll-fade reveals: the hero enters once on load, every link answers the pointer, and one statement lights up as the page's dealt moment.

## What's inside

```
index.html                      → the whole site (single page, one section per screen)
assets/styles.css               → design system (paper/ink/brass tokens, motion layer)
assets/script.js                → hero entrance, phone bar, statement moment
assets/favicon.svg              → bolt tile
assets/fonts/*.woff2            → self-hosted variable fonts (Fraunces + Inter, subset)
assets/og-image.jpg             → share preview card (WhatsApp etc.)
photos/*.jpg                    → optimised photographs (hero, visit, catalog, story, close)
contact.vcf                     → "Save contact card" download (Sanjeev Kumar Sharma)
```

No build step, no frameworks, no third-party requests — fonts are self-hosted and subset (~340 KB for all three variable faces), photographs are progressive JPEGs. The whole page transfers in well under a megabyte, which matters when a customer taps an NFC tag on mobile data.

## Sections

1. **Hero** — the shop's name set large, one fact, the photograph of the switch wall, one main action (call the shop) + "Browse the catalog"
2. **Visit** (always screen two) — address linked to Google Maps, both phones, "Get directions", and what to expect at the counter
3. **Dealt moment** — "From one switch to the whole house…" statement that lights up word by word
4. **Catalog** — ruled price-list rows in two groups (wiring & protection / light, water & everyday), photographs beside them
5. **Story** — the family counter, with the crockery shelves
6. **Gift band** — the other half of the name
7. **Brands** — plain text list: Havells · Lauritz Knudsen · L&T · Bajaj · Racold · Anchor · Orient · Jaquar · Orpat · D-Plast · Rio
8. **Close band** — dark, with the filament-bulb photograph and the call action
9. **Footer** — the address set large, phones, WhatsApp, vCard, and the shop's name set wide

On phones a sticky **Call the shop / WhatsApp** bar appears once the hero scrolls away (and hides over the close band, which has its own call action).

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Going live (needed before writing the NFC tag)

The NFC tag should carry the **public URL** of the live site, not a localhost address. Free options that work well:

| Host | How |
|---|---|
| **Cloudflare Pages** (recommended) | Push this repo to GitHub → Cloudflare Pages → connect repo → deploy (no build command, output dir `/`) |
| GitHub Pages | Repo Settings → Pages → Deploy from branch → root |
| Netlify | Drag-and-drop the folder at app.netlify.com/drop |

After deploying, test the live URL on your phone first: tap-to-call, WhatsApp, Maps and the vCard download should all work.

## Writing the NFC tag

1. Buy NTAG213/NTAG215 tags (stickers, cards, or a counter standee). A plain URL record fits easily.
2. Install the **NFC Tools** app (wakdev — free on Play Store/App Store).
3. Open app → **Write** → **Add a record** → **URL** → paste the live URL → **Write** → hold the tag to the phone until it confirms.
4. **Lock the tag** (optional, recommended): NFC Tools → Other → Lock tag. Locking is permanent — test the written tag on a second phone before locking.
5. Placement: a standee on the counter, beside the billing desk, and/or on the door. iPhones read NFC near the top edge; Androids near the back.

## Customizing

- **Phones / WhatsApp** — search `+919816366588` in `index.html` and replace everywhere (header, hero, visit, close band, footer, action bar, `wa.me` links), plus `contact.vcf`.
- **Colors** — the tokens at the top of `assets/styles.css` (`--paper`, `--ink`, `--accent`).
- **Catalog rows / brands** — the `#catalog` and `#brands` sections in `index.html` (the rows are plain `<li>` markup).
- **Photographs** — replace files in `photos/` with the shop's own shots at the same aspect ratios; keep them un-upscaled.
- **Share preview** — replace `assets/og-image.jpg` (1200×630).

## Notes

- Opening hours were not in the brief, so the page deliberately avoids an open-now claim; add hours to the Visit section once known.
- The Google Maps links use a search URL that resolves the shop; swap in the shop's listing link once it has one.
- Fonts: Fraunces (SIL OFL, undercasetype) and Inter (SIL OFL, rsms), subset with pyftsubset.

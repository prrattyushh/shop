# Allied Electrical & Gift Centre — Digital Business Card & Catalog

A premium, photograph-led one-pager for **Allied Electrical & Gift Centre**, NH-5, Shoghi, Shimla (H.P.). It opens when someone taps the shop's **NFC tag**: a digital business card (tap-to-call, WhatsApp, save contact) and a product catalog in one.

Design: dark-luxe night charcoal + brass gold, Fraunces serif display type, dense bento catalog with photography in the grid, a photographic statement band, a brand wall, and a gold call-to-action band. The hero enters once on load; one statement lights up word by word; every control answers hover/press.

## What's inside

```
index.html                → the whole site (single page)
assets/styles.css         → design system (night/brass tokens, motion layer)
assets/script.js          → hero entrance, phone bar, statement moment
assets/favicon.svg        → brass bolt tile
assets/fonts/*.woff2      → self-hosted subset variable fonts (Fraunces + Inter, ~340 KB)
assets/og-image.jpg       → share preview card (WhatsApp etc.)
photos/*.jpg              → optimised photography (≤100% of source resolution)
contact.vcf               → "Save contact card" download (Sanjeev Kumar Sharma)
```

No build step, no frameworks, no third-party requests — fonts self-hosted, photos progressive JPEGs. The page transfers well under a megabyte, which matters when a customer taps an NFC tag on mobile data.

## Sections

1. **Hero (dark)** — name set large in serif, location chip, gold call action, the switch-wall photograph with a brass keyline, facts row, brand ticker
2. **Catalog (light bento)** — photo tiles (switches, wire reels) interleaved with ruled product-list tiles (wires & cables, geysers, lighting & fans, conduits & protection) and the Gift Centre band
3. **Statement band (dark)** — "It shelves only what carries its *warranty*…" lighting up word by word, with the filament-bulb photograph
4. **Counter (light)** — the family story + dark Visit card: address, both phones, directions, WhatsApp
5. **Brand wall (dark)** — 12-cell grid: Havells, Lauritz Knudsen, L&T, Bajaj, Racold, Anchor, Orient, Jaquar, Orpat, D-Plast, Rio, "…and more"
6. **CTA band (gold)** — call + save contact card
7. **Footer (dark)** — address set large, phones, WhatsApp, vCard, giant wordmark

On phones a sticky **Call the shop / WhatsApp** bar follows the scroll (it hides over the visit card and the gold band, which already show call actions).

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Going live (needed before writing the NFC tag)

The NFC tag should carry the **public URL** of the live site, not a localhost address:

| Host | How |
|---|---|
| **Cloudflare Pages** (recommended) | Push this repo to GitHub → Cloudflare Pages → connect repo → deploy (no build command, output dir `/`) |
| GitHub Pages | Repo Settings → Pages → Deploy from branch → root |
| Netlify | Drag-and-drop the folder at app.netlify.com/drop |

Test the live URL on your phone first: tap-to-call, WhatsApp, Maps and the vCard download should all work.

## Writing the NFC tag

1. Buy NTAG213/NTAG215 tags (stickers, cards, or a counter standee).
2. Install the **NFC Tools** app (wakdev — free on Play Store/App Store).
3. **Write** → **Add a record** → **URL** → paste the live URL → **Write** → hold the tag to the phone until it confirms.
4. Optionally **lock** the tag (NFC Tools → Other → Lock tag) — permanent; test on a second phone first.
5. Placement: a standee on the counter, beside the billing desk, and/or on the door. iPhones read NFC near the top edge; Androids near the back.

## Customizing

- **Phones / WhatsApp** — search `+919816366588` in `index.html` and replace everywhere, plus `contact.vcf`.
- **Colors** — tokens at the top of `assets/styles.css` (`--night`, `--brass`, `--paper`).
- **Catalog tiles / brands** — the `#catalog` and `#brands` sections in `index.html`.
- **Photographs** — replace files in `photos/` with the shop's own shots at the same aspect ratios.
- **Share preview** — replace `assets/og-image.jpg` (1200×630).

## Notes

- Opening hours were not in the brief, so the page avoids an open-now claim; add hours to the Visit card once known.
- Google Maps links use a search URL that resolves the shop; swap in the listing link once it exists.
- Fonts: Fraunces and Inter (both SIL OFL), subset with pyftsubset.

# Allied Electrical & Gift Centre — Digital Business Card & Catalog

A premium, responsive one-page site for **Allied Electrical & Gift Centre**, NH-5, Shoghi, Shimla (H.P.). Designed to be opened when someone taps the shop's **NFC tag** — it works as a digital business card (tap-to-call, WhatsApp, save contact) and as a product catalog.

## What's inside

```
index.html          → the whole site (single page, 4 sections)
assets/styles.css   → design system (dark + copper premium theme)
assets/script.js    → header, reveal animations, mobile call bar
assets/favicon.svg  → bolt logo tile
assets/og-image.jpg → preview card shown when the link is shared on WhatsApp etc.
contact.vcf         → "Save contact card" download (Sanjeev Kumar Sharma)
```

No build step, no frameworks, no external assets except Google Fonts — it loads fast on cheap Android phones over mobile data, which is exactly what an NFC tap audience will be using.

## Sections

1. **Hero** — shop name, location chip, one-tap call + save-contact buttons
2. **Brand marquee** — scrolling strip of stocked brands
3. **Catalog** — 6 category cards: switches & wiring accessories (Lauritz Knudsen), wires & cables, geysers, lighting, conduits & pipes, protection & distribution — plus the Gift Centre banner (crockery, cellphones, toys & gifts)
4. **Brands grid** — L&T, Lauritz Knudsen, Havells, Bajaj, Racold, Anchor by Panasonic, Orient, Jaquar, Orpat, D-Plast, Rio
5. **About** — family-run story + trust points
6. **Visit** — call mobile, call landline (0177-2860786), WhatsApp, Google Maps directions

A sticky **Call now / WhatsApp** bar appears on phones once the visitor scrolls past the hero.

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

1. Buy NTAG213/NTAG215 tags (stickers, cards, or a standee card for the counter). NTAG213 (144 bytes) is enough — a plain URL fits easily.
2. Install the **NFC Tools** app (wakdev — free on Play Store/App Store).
3. Open app → **Write** → **Add a record** → **URL** → paste the live URL (e.g. `https://alliedelectrical.in`) → **Write** → hold the tag to the phone until it confirms.
4. **Lock the tag** (optional, recommended): NFC Tools → Other → Lock tag. Locking is permanent — test the written tag on a second phone before locking.
5. Practical placement: on the shop counter as a standee, beside the billing desk, and/or on the door. Tip: iPhone NFC readers only activate near the top edge of the phone; Android near the back.

## Customizing

- **Phones / WhatsApp number** — search `+919816366588` in `index.html` and replace everywhere (header CTA, visit cards, mobile bar, `wa.me` link), plus `contact.vcf`.
- **Colors** — tweak the CSS variables at the top of `assets/styles.css` (`--copper-2`, `--bg`, etc.).
- **Catalog items / brands** — edit the `#catalog` and `#brands` sections in `index.html`.
- **Share preview image** — replace `assets/og-image.jpg` (1200×630) if you rebrand.

## Notes

- Product photos, the shop's Google Maps listing link, and opening hours are easy add-ons later — the contact card and maps link already use a search URL that resolves the shop on Google Maps.
- Fonts load from Google Fonts; the site degrades gracefully to system fonts offline.

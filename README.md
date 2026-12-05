# Allied Electrical & Gift Centre — Digital Business Card & Catalog

A vivid, electric, interactive one-pager for **Allied Electrical & Gift Centre** — Shop 15, NH-5, near Tara Devi Temple, Shoghi, Shimla (H.P.). It opens when someone taps the shop's **NFC tag**: it replaces the business card *and* acts as the product brochure.

Design: white ground with an electric blue→cyan→teal system — aurora blobs drifting behind the hero, gradient display type (Space Grotesk + Fraunces italic), glass spec chips floating over the photography, a dark aurora numbers band, and motion everywhere it has a purpose: hero word-mask entrance with blur, a cursor-following glow, magnetic call buttons, shimmer sweep on the gold call-to-action, staggered scroll reveals, count-up specs, animated catalog filtering, and a sticky call bar on phones.

## What's inside

```
index.html                → the whole page
assets/styles.css         → design system (white/ink/gold tokens + motion)
assets/script.js          → entrance, reveals, count-ups, catalog filters, phone bar
assets/fonts/*.woff2      → self-hosted subset variable fonts (Fraunces + Inter)
assets/og-image.jpg       → WhatsApp/share preview card (aurora style)
photos/*.jpg              → optimised photography
contact.vcf               → "Save contact card" (adds the shop to a phone in one tap)
```

No build step, no frameworks, no third-party requests. Transfers well under a megabyte — built for NFC taps on mobile data.

## The catalog (interactive)

Filter chips (Everything / Switches & sockets / Wires & cables / Water heaters / Lighting & fans / Protection / Conduits / Gift centre) animate the product cards in and out. Every card carries **genuine, sourced product facts**:

- **Lauritz Knudsen** — ex-L&T Switchgear, Schneider group since 2020, renamed 2024; Englaze/Engem/Entice modular ranges, Exora switchgear
- **Anchor by Panasonic** — Panasonic Life Solutions India since 2007; Roma, Penta Modular Zen (tested 2 lakh operations), Ziva; UNO Mini MCBs 3 kA
- **Havells** — Life Line Plus S3 (HRFR), Life Guard (FR-LSH), Life Shield (HFFR); IS 694, 1100 V, 99.97% electrolytic copper, 0.5–6 sq mm, 90/180 m coils
- **Racold** — Ariston Thermo Group, Italy; Andris Uno 10/15/25 L, Andris Slim, Altro i+ instant; titanium-enamel tanks, 8 bar, 2/3/5-year warranties
- **Orient** — CK Birla group, fans since 1954; BLDC fans 28–45 W vs conventional 75–90 W; Aeroslim IoT 260 CMM, 5-yr warranty
- **D-Plast** — rigid PVC conduits to IS 9537 pattern, 16–32 mm, 3 m lengths

Every card's **Enquire** button opens WhatsApp with a pre-filled message about that exact category — the page works as an order-taking tool, not just a brochure.

**"The numbers to ask for"** — a count-up strip teaching customers the specs that separate genuine product from grey market (1100 V, 10 kA, 30 mA, 8 bar, 2 lakh, 5 yr).

## Contact layer

- Tap-to-call mobile (+91 98163 66588) and landline (0177 2860786)
- WhatsApp deep links with pre-filled messages per product category
- Google listing link (share.google/hqXjSrqRyZJgWxLoX) and Maps directions
- vCard download with the full address
- Sticky Call/WhatsApp bar on phones (hides where a call action is already visible)

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Going live (before writing the NFC tag)

Host it (Cloudflare Pages / GitHub Pages / Netlify drop — output dir `/`, no build command), test the live URL on a phone, then write the URL to an NTAG213/215 tag with the **NFC Tools** app (Write → Add record → URL). Optionally lock the tag after testing on a second phone.

## Customizing

- **Exact product list** — when ready, edit the `#catalog` cards in `index.html`; each card is self-contained with its own WhatsApp link.
- **Phones / WhatsApp** — search `+919816366588` everywhere in `index.html` + `contact.vcf`.
- **Colors** — tokens at the top of `assets/styles.css`.
- **Share preview** — replace `assets/og-image.jpg` (1200×630).

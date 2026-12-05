# Orbit Granites website

Single-page B2B site: React 19, Vite, Tailwind CSS 4, Motion (`motion/react`), Lucide.

## Run
    npm install
    npm run dev       # local development
    npm run build     # production output in dist/
    npm run preview   # serve the build
    npm run lint
    npm test

## Edit content
- Company details: `src/data/company.js` (also update the metadata and JSON-LD in `index.html`)
- Products: `src/data/products.js`
- Highlights, factory chapters, supply network, gallery: `src/data/content.js`

## Add photographs
Every photo is currently a labelled placeholder. Save real photos as
`src/assets/photos/<slot>.webp` (jpg/png also work) and rebuild.

| Slot | Content | Suggested size |
|---|---|---|
| hero | stone or factory, full bleed | 2400×1600 |
| about | cutting facility | 1200×1500 |
| kuppam-white, kuppam-green | product / texture reference | 1200×1500 |
| kuppam-white-yard, kuppam-green-yard | stock yard | 1200×800 |
| selection, cutting, polishing, inspection, dispatch | factory chapters and gallery | 1200×1500 |
| stock-yard, premises | gallery | 1600×1100 |
| crane | gallery | 900×1200 |

Images are cropped to fill their frames (the lightbox shows them whole). If a product
card has embedded text, supply a version framed for 4:5. Set `width`, `height` and `alt`
in `src/data/media.js` to match each real photo.

## To confirm before launch
- **GSTIN**: the supplied `33AAEF08060G1ZD` has a digit zero where a GSTIN's PAN needs a letter,
  and fails the check-digit test. `33AAEFO8060G1ZD` (letter O) passes. Verify on the certificate.
- Photographs (company PDF), official logo if any, product dimensions, finishes, stock and delivery terms.
- Factory chapter wording, especially polishing and inspection, against actual practice.
- Production domain: then add canonical URL, `og:url` and an absolute `og:image` to `index.html`.

The supply graphic is a labelled schematic, not a map. No testimonials, pricing or social links are included.

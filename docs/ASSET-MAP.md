# Asset & Section Breakdown

Every image goes in `assets/` with exactly the filename below. Each slot's aspect ratio is locked in CSS, so the layout never shifts. A file that's slightly off-ratio is cropped from the centre (`object-fit: cover`). Until a file exists, the page shows a striped placeholder with its filename, ratio and size.

**Export settings:** JPG, sRGB, quality 80–85, long edge as listed (already 2× for retina). Keep each file under about 400 KB (hero under 600 KB). Converting to WebP/AVIF later is fine: change the `src` extension to match.

| # | Section | File | Ratio | Pixels | Notes |
|---|---------|------|-------|--------|-------|
| 01 | Hero | `hero-model.jpg` | 16:10 | 2400×1500 | **Current target (v4):** two models, ~30% headroom. Prompt: [STOREFRONT-ASSETS.md](STOREFRONT-ASSETS.md), Batch A. Not generated yet. |
| 01 | Hero *(fallback)* | `hero-editorial.jpg` | 16:10 | 2400×1500 | Shown until `hero-model.jpg` exists. `hero-01.jpg` and `hero-01-mobile.jpg` are no longer referenced. |
| 01 | Hero *(retired)* | `hero-01-mobile.jpg` | 4:5 | 1080×1350 | No longer used: phones now crop `hero-model.jpg` into a photo band above the type. |
| 01 | Hero *(retired)* | `hero-01-cutout.png` | 16:9 | 2400×1350 | No longer used. |
| 01 | Hero trust card | `avatar-01.jpg` … `avatar-04.jpg` | 1:1 | 160×160 | Customer headshots. 01–03 are reused in section 03. |
| 02 | New Arrivals | `arrivals-01.jpg` … `arrivals-03.jpg` | 4:5 | 1200×1500 | Product cards. Badge sits top-left, add-to-bag button bottom-right. |
| 03 | Upgrade Your Wardrobe (curved carousel) | `wardrobe-01.jpg` … `wardrobe-09.jpg` | 3:4 | 900×1200 | Shown at about 230px wide and bent in 3D, so keep subjects bold and centred. |
| 04 | Why Choose Us | `why-01.jpg` | 4:5 | 1200×1500 | "Quality Product" glass tag overlays the lower-middle (about 75% down). |
| 04 | Why Choose Us | `why-02.jpg` | 1:1 | 600×600 | Sits in the carved bottom-right corner of the dark card. |
| 05 | Our New Collection | `collection-01.jpg` … `collection-06.jpg` | 4:5 | 1200×1500 | Same rules as New Arrivals. |
| 06 | Built for the Streets (bento) | `lookbook-01.jpg` | 4:5 | 1200×1500 | Small tile, row 1 left. |
| 06 | Built for the Streets | `lookbook-02.jpg` | 8:5 | 2400×1500 | Wide tile, row 1. The **"50% OFF" card covers the right ~35%**, so place the product left of centre. Cropped to 1:1 on mobile. |
| 06 | Built for the Streets | `lookbook-03.jpg` | 8:5 | 2400×1500 | Wide tile, row 2. The **text card covers the left ~35%**, so place the product right of centre. Cropped to 1:1 on mobile. |
| 06 | Built for the Streets | `lookbook-04.jpg` | 4:5 | 1200×1500 | Small tile, row 2 right. |
| 07 | Customer Feedback | `testimonial-01.jpg` … `testimonial-03.jpg` | 4:3 | 1600×1200 | CSS forces greyscale, but generate them B&W anyway. |
| 08 | Newsletter — Step Into Style | `newsletter-01.jpg` | 4:3 | 1600×1200 | Blended with `multiply` onto the card colour `#E6DED3`. A matching backdrop makes it melt in. |
| 09 | Footer | `footer-video-poster.jpg` | 4:3 | 1200×900 | Poster for the "Watch the film" card. |
| 09 | Footer *(optional video)* | `brand-film.mp4` | 16:9 | 1920×1080 | 6–8 s, H.264, no audio needed, under 8 MB. Plays in a pop-up. |

**Totals:** 36 images (35 required + 1 optional cutout) and 1 optional video.

## Colour tokens to match in photography

| Token | Hex | Where |
|-------|-----|-------|
| Sage backdrop | `#7F8B80` | Hero |
| Product backdrop | `#E8E7E1` | All product cards |
| Page | `#F4F3EF` | Page background |
| Cream | `#ECE5C4` | Why Choose Us card |
| Sand | `#E6DED3` | Newsletter card / photo backdrop |
| Blush | `#F5C8CB` | Lookbook-02 split background |
| Sky | `#DCE6F3` | Lookbook-03 split background |
| Ink | `#111111` | Text, buttons, dark card |
| Lime | `#D8E46C` | Footer logo accent |

## Making the hero cutout (retired in v2)

> The v2 hero puts the model below the headline, so the cutout layer has been removed from `index.html`. The steps below only apply if you go back to the original framing.

1. Generate `hero-01.jpg` at 2400×1350.
2. Remove the background with any tool (Photoshop *Remove Background*, Canva, remove.bg, Photopea). Google Flow exports don't include transparency.
3. Keep the canvas **exactly** 2400×1350 with nothing moved. Export as PNG-24 with transparency → `hero-01-cutout.png`.
4. The page stacks it on the same box and crop as the background, so it lines up pixel for pixel. Shadows under the stool can stay in the background layer.

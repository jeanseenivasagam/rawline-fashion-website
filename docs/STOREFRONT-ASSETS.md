# Storefront Assets & Google Flow Prompts (v2)

These are the new image slots for the hero fix and the storefront pages. All slots are aspect-locked in CSS, and missing files show a labelled placeholder. Product-gallery angles are the exception: if one is missing, it's quietly removed.

Where possible, new slots use ratios Flow generates natively (16:9, 4:3, 1:1, 3:4), so nothing needs cropping. Flow's original download is about 1K. Use **Download → 2K** for any file listed at 1600px or wider.

## 1. Asset manifest

| Page | File | Ratio | Pixels | Flow setting | Notes |
|------|------|-------|--------|--------------|-------|
| Home (hero) | `hero-model.jpg` | 16:10 | 2400×1500 | 16:9, trim sides | Two models, ~30% headroom. The page loads this first and falls back to `hero-editorial.jpg` until it exists |
| Collections | `collections-hero.jpg` | 16:9 | 2400×1350 | 16:9 | Text sits bottom-left; becomes 4:5 on mobile (centre crop) |
| Collections | `essentials-01.jpg` | 3:4 | 1200×1600 | 3:4 | Tall bento tile |
| Collections | `essentials-02.jpg` | 16:9 | 1600×900 | 16:9 | Wide bento tile |
| Collections | `essentials-03.jpg` | 1:1 | 800×800 | 1:1 | Notched corner of the cream card |
| Collections | `streets-01.jpg` | 3:4 | 1200×1600 | 3:4 | Tall bento tile |
| Collections | `streets-02.jpg` | 16:9 | 1600×900 | 16:9 | Wide bento tile |
| Collections | `streets-03.jpg` | 1:1 | 800×800 | 1:1 | Notched corner of the dark card |
| New | `new-hero.jpg` | 16:9 | 2400×1350 | 16:9 | Text sits bottom-left |
| About | `about-hero.jpg` | 16:9 | 2400×1350 | 16:9 | Full-width image under the title |
| About | `about-studio.jpg` | 3:4 | 1200×1600 | 3:4 | Beside "Our philosophy" |
| About | `craft-01.jpg` … `craft-03.jpg` | 1:1 | 1000×1000 | 1:1 | Craftsmanship cards |
| Contact | `contact-studio.jpg` | 4:3 | 1600×1200 | 4:3 | Inside the "Visit the studio" card |
| Product *(optional)* | `products/<id>-2.jpg` | 4:5 | 1200×1500 | 3:4, trim top/bottom | Back view, 9 apparel products |
| Product *(optional)* | `products/<id>-3.jpg` | 4:5 | 1200×1500 | 3:4, trim top/bottom | Fabric close-up, 9 apparel products |

**Totals:** 15 page images plus 18 optional product angles.

Product IDs that take angles: `urban-street-hoodie`, `heavyweight-boxy-tee`, `utility-cargo-pants`, `urban-hoodie-black`, `wide-cargo-pants`, `essential-tee-white`, `relaxed-sweatshirt-slate`, `striped-shirt-sage`, `graphic-tee-white`.
Make an `assets/products/` folder for those.

All other product cards reuse the images you already generated.

---

## 2. Google Flow prompts

Every prompt ends with the same Style Lock used for the first batch, so the whole site grades as one set:

> Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.

### Batch A — Homepage hero (`hero-model.jpg`)

**Why the previous hero crops badly.** In `hero-editorial.jpg` the model's beanie sits about 4% from the top edge. On desktop, where the 16:10 frame is cropped vertically, his head runs into the nav. On phones, the single centred figure meant the headline used to sit across his face. This prompt builds the fix into the photo: a pulled-back composition with roughly 30% empty headroom, and two models placed in the band that both the desktop and the phone crops keep.

**Where things sit in the final 16:10 frame (the CSS depends on this):**

| Zone | Position | Why |
|---|---|---|
| Empty backdrop | left 0–44% | headline, intro and CTAs on desktop |
| The two models | 46–84% across | visible in the phone crop, which shows 30–85% |
| Headroom | top 28–32% empty above both heads | nav and cover lines never touch a head; wide screens can crop the top safely |
| Cover lines | right 16%, top 35% kept clear | "N°07" block on desktop |
| Feet | end ~4% above the bottom edge | the trust card and chips overlap the floor, not the bodies |

**`hero-model.jpg`** · Flow **16:9**, download **2K**, then trim ~5% from each side to 16:10 and resize to 2400×1500. The percentages in the prompt are for the 16:9 frame; after trimming they land on the positions in the table above.

```
Wide 16:9 high-end fashion magazine campaign photograph in the style of a Highsnobiety or 032c editorial, composed for a website hero that has a very large white headline and body text on the left and small cover lines in the top-right corner. Pulled-back composition: two models stand side by side, full length, and together they fill only the band from 46 to 80 percent across the frame. The left 44 percent of the frame is completely empty backdrop.

Headroom: the tops of both models' heads sit between 28 and 32 percent down from the top edge of the frame, so the entire top quarter of the image is empty backdrop with nothing in it. Both full heads, faces and hair are fully inside the frame with generous space above them. Their shoes end about 4 percent above the bottom edge. Each figure is roughly 65 percent of the frame height.

Models and pose: a woman in her mid-twenties stands on the left of the pair, weight on one leg, one hand in her trouser pocket, chin level, calm direct gaze into the lens, dark hair tied back so her whole face is visible. A man in his mid-twenties stands half a step behind her right shoulder, slightly taller, short cropped dark hair with no hat, arms relaxed with his hands loosely in his hoodie pocket, looking into the lens with a quiet, confident expression. Both faces are fully visible and unobstructed: no hair, hands, hoods or props across either face. Natural, unposed body language, as if they know each other.

Outfits (heavyweight streetwear, plain and logo-free): the woman wears a slate-blue brushed loopback cotton raglan crewneck sweatshirt with flatlocked raglan seams and a heavier ribbed cuff and hem, black wide-leg cotton twill cargo trousers with box-pleated bellow pockets on both thighs and drawcord hems pulled in just above the shoe, a small flat black nylon crossbody bag worn across her body, and white leather low-top sneakers. The man wears an oversized heather-grey 420gsm brushed cotton fleece hoodie with a dropped shoulder, a double-layer hood resting down on his back and a kangaroo pocket, over black cotton ripstop cargo trousers with a relaxed seat, a leg tapered below the knee, snap-flap cargo pockets and a slight stack at the ankle, and black leather low-top sneakers. Visible ripstop grid, fleece marl, twill and rib textures. No logos, labels, prints or text on any garment. The palette is held to heather grey, slate, black and white so nothing glares.

Backdrop: one seamless matte paper backdrop in deep charcoal-olive (around #3B403A), completely plain and uncluttered. No curtains, light stands, softboxes, modifiers, cables, seams, folds, wrinkles or visible floor line anywhere in the frame, including the corners and edges. A soft, wide pool of light on the backdrop directly behind the models falls off smoothly to darker tones toward the left edge, the top and the corners.

Lighting: a large octabox key light from camera-right at 45 degrees, slightly above head height, sculpting the fleece, ripstop and twill; gentle fill so both faces are evenly lit with soft shadows; a subtle cool rim light from behind-left separating hair and shoulders from the backdrop; soft contact shadows on the floor under their feet. No bright specular highlights anywhere in the left half of the frame.

Camera: chest height, 50mm lens, f/5.6, both models in sharp focus, medium-format look.

Finish: editorial magazine campaign photography, muted charcoal-and-olive colour grade with slightly lifted blacks, subtle fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, no text, no logos, no watermark.
```

**Negative / avoid:**
```
cropped head, cropped hair, head touching top edge, tight framing, close-up, models centred in frame, models on the left side, face covered, hair over face, hood up, hat, sunglasses, text, letters, logo, watermark, brand name, studio equipment, softbox, light stand, curtain, visible floor seam, busy background, bright highlights on the left, lens flare, extra people, cartoon, CGI, plastic skin, extra fingers, deformed hands, cropped feet
```

**Check before you use it:** at least 25% clear space above the taller head, both faces fully visible, and nothing (equipment or light spill) in the corners. If the models drift towards the centre, regenerate rather than crop: cropping in would cut the headroom.

### Batch B — Collections

**`collections-hero.jpg`** · 16:9
```
Wide 16:9 editorial group campaign photograph of three young friends of different ethnicities on an urban rooftop at dusk, standing and leaning against a low concrete parapet, relaxed and talking. Styling: oversized heather-grey brushed-fleece hoodie, stone heavyweight boxy tee under an open sage-green striped poplin shirt, black wide-leg cargo trousers, a black graphic tee with an off-white geometric print, black and white sneakers. A muted city skyline is softly out of focus behind them. Place the group centre-right; keep the lower-left third calmer and slightly darker because a headline and button overlay there. Lighting: soft overcast dusk light with a gentle warm rim light from the right. Camera: eye level, 35mm lens, f/4. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

**`essentials-01.jpg`** · 3:4
```
Vertical 3:4 editorial street fashion photograph of a young woman walking past a pale smooth concrete wall, full length, mid-stride, wearing a stone heavyweight boxy cotton tee under an open sage-green striped poplin shirt, light-grey relaxed trousers and white sneakers, looking slightly off-camera. Soft diffused morning daylight from the left with a long gentle shadow on the wall. Camera: eye level, 50mm lens, f/4, subject centred with space above the head. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

**`essentials-02.jpg`** · 16:9
```
Wide 16:9 still-life photograph of neatly folded heavyweight tees and hoodies stacked in three low piles on an oatmeal linen-covered table, colours stone, sage, heather grey, white and black, ribbed hems and cuffs visible, one hoodie draped casually over the edge. Soft north-facing window light from the left with gentle shadows. Camera: three-quarter overhead angle, 50mm lens, f/8, products centred with calm space around them. Editorial product photography, muted earthy palette, soft matte colour grade, fine film grain, true-to-life fabric texture, photorealistic, no text, no logos, no labels, no watermark.
```

**`essentials-03.jpg`** · 1:1
```
Square 1:1 macro photograph of heather-grey brushed cotton fleece meeting a thick ribbed cuff, the soft brushed surface and individual rib channels in sharp detail, raking side light from the right revealing the texture, shallow depth of field, 100mm macro lens f/5.6, fabric filling the frame. Editorial product photography, muted palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.
```

**`streets-01.jpg`** · 3:4
```
Vertical 3:4 editorial street fashion photograph of a young man descending a concrete subway staircase, shot from a low angle, wearing black ripstop wide-leg cargo trousers, an oversized heavyweight white tee with a bold abstract black geometric back graphic (no letters), a black technical-nylon crossbody bag and black sneakers. Mixed light: cool overhead fluorescent and a shaft of daylight from the top of the stairs creating crisp shadows on the steps. Camera: 28mm lens, f/4, subject centred, full figure. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

**`streets-02.jpg`** · 16:9
```
Wide 16:9 editorial photograph of two young friends leaning on a steel railing under a concrete overpass, one in a black pullover hoodie and black utility cargo pants, the other in a slate loopback sweatshirt and wide black cargos with a black duffel bag at their feet. Repeating concrete pillars recede into soft focus. Overcast daylight with soft shadows. Camera: eye level, 35mm lens, f/4, subjects slightly left of centre. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

**`streets-03.jpg`** · 1:1
```
Square 1:1 macro photograph of a black cotton ripstop cargo pocket with a flap, a matte black snap and a tight bar-tack at the corner, the ripstop grid weave clearly visible, hard side light from the left creating crisp texture shadows, 100mm macro lens f/8, detail filling the frame. Editorial product photography, monochrome palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.
```

### Batch C — New Arrivals

**`new-hero.jpg`** · 16:9
```
Wide 16:9 editorial fashion campaign photograph of a young man standing in the right third of the frame against a plain seamless sage-green studio backdrop (#7F8B80), weight on one leg, hands relaxed, looking into the lens, wearing a heavyweight black tee with a large off-white abstract geometric front print (no letters), black wide-leg cargo trousers with bellow pockets and black sneakers. The left 50 percent of the frame is clean empty backdrop that is slightly darker toward the bottom-left, because a headline and button overlay there. Lighting: soft key light from camera-right, gentle fill, soft floor shadow. Camera: eye level, 50mm lens, f/5.6, full figure. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### Batch D — About

**`about-hero.jpg`** · 16:9
```
Wide 16:9 candid documentary-style photograph inside a bright minimal design studio: four young designers gathered around a long pale-oak table reviewing fabric swatches, folded tees and paper pattern pieces, one pointing at a swatch, others leaning in. Simple white walls, steel clothing rails with a few garments in the background, large windows. Soft natural window light from the left. Camera: eye level, 35mm lens, f/4, group centred. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

**`about-studio.jpg`** · 3:4
```
Vertical 3:4 photograph of a pattern maker at a cutting table chalking the outline of a paper pattern onto heavyweight stone-coloured cotton, focus on hands, chalk and fabric, face partly visible and out of focus, sleeves rolled up, measuring tape around the neck. Soft daylight from a window on the left. Camera: 50mm lens, f/2.8, slightly elevated angle. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade with slightly lifted blacks and fine film grain, true-to-life fabric texture, photorealistic, no text, no logos, no watermark.
```

**`craft-01.jpg`** · 1:1
```
Square 1:1 overhead macro photograph of fabric swatches fanned out in a neat arc: heather-grey brushed fleece, stone cotton jersey, black cotton ripstop, sage-and-white striped poplin and washed denim, each texture crisp and distinct, on a pale oak surface. Soft even daylight. 90mm lens f/8. Editorial product photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.
```

**`craft-02.jpg`** · 1:1
```
Square 1:1 overhead photograph of a cutting table: kraft-paper pattern pieces laid on black cotton twill, heavy steel fabric shears, a tailor's chalk, pins and a yellowed measuring tape, arranged naturally as if mid-work. Soft daylight from the left with gentle shadows. 50mm lens f/8. Editorial product photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.
```

**`craft-03.jpg`** · 1:1
```
Square 1:1 close-up photograph of an industrial sewing machine needle stitching the ribbed cuff of a heather-grey hoodie, the operator's fingers guiding the fabric, thread tension and stitch line in sharp focus, background softly blurred. Warm task light from above-left. 100mm macro lens f/4. Editorial photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.
```

### Batch E — Contact

**`contact-studio.jpg`** · 4:3
```
Horizontal 4:3 interior photograph of a minimal streetwear showroom: brushed steel clothing rails holding hoodies, tees and cargo trousers in stone, sage, grey and black, a polished concrete floor, a low pale-oak bench, one large window letting in soft daylight, white walls, calm and uncluttered. Camera: eye level, 28mm lens, f/5.6, straight verticals. Editorial interior photography, muted earthy palette, soft matte colour grade, fine film grain, photorealistic, no text, no logos, no signage, no watermark.
```

### Batch F — Product gallery angles (optional, 18 images)

**How to keep them consistent:** in Flow, attach the existing product image (for example `assets/arrivals-01.jpg`) as an **Ingredient / reference image**, then paste the prompt. Generate at 3:4 and crop to 4:5. Save as `assets/products/<id>-2.jpg` (back) and `<id>-3.jpg` (detail).

Back-view prompt (`-2`): paste this, replacing the bracketed parts from the table:
```
Using the attached image as the reference for the exact same model, garment, colours and backdrop: vertical e-commerce fashion photograph of the same outfit seen from directly behind, the model standing straight with arms relaxed, showing [BACK]. Same seamless warm light-grey studio backdrop (#E8E7E1), same soft even overhead light with frontal fill, eye level, 70mm lens, f/8, framed from just above the head to mid-thigh, subject centred, top 8 percent of the frame empty. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade with slightly lifted blacks and fine film grain, true-to-life fabric weave and stitching, photorealistic, no text, no logos, no watermark.
```

Detail prompt (`-3`):
```
Using the attached image as the reference for the exact same garment and colour: vertical close-up fabric detail photograph of [DETAIL], the weave and stitching in sharp focus, filling the frame, raking side light from the left to reveal texture, warm light-grey background where visible (#E8E7E1), 100mm macro lens, f/8. Editorial product photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no labels, no watermark.
```

| Product id | Reference image | [BACK] | [DETAIL] |
|---|---|---|---|
| `urban-street-hoodie` | `arrivals-01.jpg` | the back of the oversized heather-grey hoodie with the hood down, dropped shoulders and ribbed hem | the heather-grey marl fleece at the kangaroo pocket edge and ribbed cuff |
| `heavyweight-boxy-tee` | `arrivals-02.jpg` | the back of the stone boxy tee, dropped shoulders and straight hem | the thick 2×2 rib collar and dense stone jersey knit |
| `utility-cargo-pants` | `arrivals-03.jpg` (no model: "the same garment on an invisible mannequin") | the back of the black ripstop cargo pants with rear patch pockets | the black ripstop grid weave at a flap cargo pocket with bar-tacks |
| `urban-hoodie-black` | `collection-01.jpg` | the back of the black hoodie with the double-layer hood resting on the shoulders | the double-layer hood edge and black loopback fleece texture |
| `wide-cargo-pants` | `collection-02.jpg` (invisible mannequin) | the back of the wide black cargo trousers pooling at the hem | the drawcord hem and diagonal twill weave of the black cargos |
| `essential-tee-white` | `collection-03.jpg` | the back of the oversized white tee, plain and clean | the small abstract grey chest print on soft white combed-cotton jersey |
| `relaxed-sweatshirt-slate` | `collection-04.jpg` | the back of the slate raglan sweatshirt with the black duffel bag strap across one shoulder | the raglan sleeve seam and brushed slate loopback fabric |
| `striped-shirt-sage` | `collection-05.jpg` | the back of the relaxed sage-and-white striped poplin shirt with a box pleat | the sage stripe poplin weave at the collar and top button |
| `graphic-tee-white` | `collection-06.jpg` | the full bold abstract black geometric back graphic on the white tee (no letters) | the screen-printed black graphic edge on heavy white cotton jersey |

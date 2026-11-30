# Google Flow Image Prompts — RAWLINE

The prompts are grouped into batches by page section. Each one is self-contained, so you can paste it straight into Flow. Every prompt already ends with the shared **Style Lock** so the whole set grades the same way.

---

## How to use these in Flow

1. **Aspect ratio.** Each prompt lists a **target ratio** and a **fallback**. If Flow's image model offers the target ratio, use it. If not, generate at the fallback and crop to the target. The prompts keep subjects centred with margin, so the crop is safe.
2. **One batch per session.** Generating a whole batch in one sitting keeps lighting and colour consistent. Generate 2–4 variations per prompt and keep the best.
3. **Consistency via Ingredients.** Once you like a generated product backdrop (Batch 2) or the hero model, save it as an *Ingredient*/reference image. Attach it to later prompts in the same batch so the backdrop tone and light match exactly.
4. **Negative prompt.** If your Flow model has a negative/avoid field, paste the **Universal Negative** below. If it doesn't, the prompts already end with "no text, no logos…", which covers the essentials.
5. **Upscale and export** to the pixel size in [ASSET-MAP.md](ASSET-MAP.md), then save with the exact filename.

### Style Lock (already appended to every prompt)

> Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.

### Universal Negative

```
text, letters, watermark, logo, brand name, signature, frame, border, collage, split screen (unless requested), cartoon, illustration, 3D render, CGI, plastic skin, airbrushed skin, oversaturated colours, neon, HDR halo, lens flare, blurry, out of focus subject, low resolution, jpeg artifacts, extra fingers, deformed hands, extra limbs, distorted face, cross-eyed, cropped head (unless requested), busy background, clutter
```

---

## Batch 1 — Hero (section 01)

### `hero-01.jpg` · target 16:9 · 2400×1350 · fallback 16:9

```
Wide 16:9 editorial fashion campaign photograph. A young man in his early twenties with a calm, self-assured expression sits on a simple light-oak wooden stool in the exact centre of the frame, body turned slightly toward camera-left, one foot resting on the stool rung so the knee is raised, forearm relaxed on the knee, looking directly into the lens. Styling: black ribbed-knit beanie pulled low, oversized light-blue and white pinstripe cotton poplin shirt worn open and slightly rumpled over a heather-grey crew-neck tee, loose straight-leg khaki chino trousers in washed cotton twill with soft natural creases, clean white leather low-top sneakers. Background: seamless matte sage-green paper backdrop (#7F8B80) with a subtle radial falloff, slightly darker at the edges, no props besides the stool. Lighting: large diffused softbox key light from camera-left at 45 degrees, gentle fill from the right, soft contact shadow under the stool, faint cool rim light separating the shoulders from the backdrop. Camera: eye level, 50mm lens, f/5.6, full figure visible from beanie to sneakers with generous empty backdrop on both sides; the head sits in the upper third, about 20 to 30 percent down from the top edge, because a large headline will run across the image at that height. Fabric detail: crisp poplin weave and fine stripe, chunky rib of the beanie, matte brushed twill. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `hero-01-mobile.jpg` · target 4:5 · 1080×1350 · fallback 3:4 or 9:16

```
Vertical 4:5 editorial fashion campaign photograph, same scene as a wide studio campaign: a young man in his early twenties sits on a light-oak wooden stool, centred, one foot on the rung with the knee raised, forearm resting on the knee, calm direct gaze into the lens. Styling: black ribbed-knit beanie, oversized light-blue and white pinstripe cotton poplin shirt open over a heather-grey crew-neck tee, loose khaki washed-twill chinos, white leather low-top sneakers. Background: seamless matte sage-green paper backdrop (#7F8B80) with a soft radial falloff. Lighting: large softbox key from camera-left at 45 degrees, soft fill from the right, gentle floor shadow, faint rim light on the shoulders. Camera: eye level, 35mm lens, f/5.6, full body in frame; keep the top 35 percent of the frame mostly empty backdrop with the head just below it, and leave clear space at the bottom below the sneakers. Fabric detail: crisp poplin stripe, chunky beanie rib, matte brushed twill. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `avatar-01.jpg` … `avatar-04.jpg` · target 1:1 · 160×160 (generate at 1024×1024, downscale)

Generate four separate images with one prompt each. They appear as tiny overlapping circles, so keep faces large and centred.

```
avatar-01: Square 1:1 close-up headshot of a smiling young Black woman in her mid-twenties with short natural coily hair, wearing a cream knit sweater, face centred and filling 70 percent of the frame, plain warm light-grey backdrop (#E8E7E1), soft frontal window light, 85mm lens, f/2.8. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.

avatar-02: Square 1:1 close-up headshot of a young East Asian man in his late twenties with a relaxed grin and a short textured crop, wearing a charcoal crew-neck tee, face centred and filling 70 percent of the frame, plain warm light-grey backdrop (#E8E7E1), soft frontal window light, 85mm lens, f/2.8. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.

avatar-03: Square 1:1 close-up headshot of a young South Asian woman in her early thirties with long dark hair tucked behind one ear and a warm smile, wearing a sage-green overshirt, face centred and filling 70 percent of the frame, plain warm light-grey backdrop (#E8E7E1), soft frontal window light, 85mm lens, f/2.8. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.

avatar-04: Square 1:1 close-up headshot of a young white man in his mid-twenties with a light beard and wavy brown hair, friendly half-smile, wearing a black hoodie, face centred and filling 70 percent of the frame, plain warm light-grey backdrop (#E8E7E1), soft frontal window light, 85mm lens, f/2.8. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.
```

---

## Batch 2 — Product cards: New Arrivals + New Collection (sections 02 & 05)

**Shared look for all nine product images:** warm light-grey seamless backdrop `#E8E7E1`, soft even studio light, the same camera height. A NEW/SALE badge sits top-left and a round add-to-bag button bottom-right, so keep those corners free of important detail.

### `arrivals-01.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 e-commerce fashion photograph. A young man with a neutral, slightly guarded expression stands facing the camera with hands in the front pocket of an oversized heather-grey pullover hoodie, hood up and framing his face; the hoodie is heavyweight brushed cotton fleece with a visible marl texture, dropped shoulders, ribbed cuffs and hem, no logo. Grey heather sweatpants just visible at the bottom. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: large overhead softbox plus frontal fill for soft, even light with a gentle shadow beneath the chin. Camera: eye level, 70mm lens, f/8, framed from just above the head to mid-thigh, subject centred with even margins left and right, top 8 percent of the frame empty. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `arrivals-02.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 e-commerce fashion photograph. A young man with short cropped hair stands relaxed and square to the camera, arms loose at his sides, wearing a heavyweight boxy stone-grey cotton jersey t-shirt with dropped shoulders and a thick ribbed crew neck, the fabric showing a dense matte knit and soft vertical drape, tucked loosely into black relaxed trousers. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: large overhead softbox plus frontal fill, soft and even, minimal shadow. Camera: eye level, 70mm lens, f/8, framed from just above the head to mid-thigh, subject centred with even side margins, top 8 percent of the frame empty. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `arrivals-03.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 ghost-mannequin product photograph of black utility cargo pants standing upright as if worn by an invisible body, front view, relaxed tapered leg, large bellowed side cargo pockets with flap closures, knee darts, a webbing belt loop, and a matte black cotton ripstop fabric with a visible fine grid weave and subtle top-stitching. Centred, full length from waistband to hem, equal margin above and below. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: soft overhead softbox with gentle side fill to reveal fabric folds, soft contact shadow at the hem. Camera: straight-on, 90mm lens, f/11, high detail. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade with slightly lifted blacks and fine film grain, true-to-life fabric weave and stitching, photorealistic, no text, no logos, no watermark, no visible mannequin.
```

### `collection-01.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 e-commerce fashion photograph. A young man with dark curly hair stands with a slight three-quarter turn to camera-right, chin lowered a touch, wearing a black midweight pullover hoodie with a double-layer hood resting on the shoulders, kangaroo pocket and ribbed cuffs, the cotton fleece showing a soft matte surface and crisp seams, no logo, with black relaxed trousers. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: large overhead softbox plus frontal fill, soft and even, subtle shadow under the hood. Camera: eye level, 70mm lens, f/8, framed from just above the head to mid-thigh, subject centred, top 8 percent of the frame empty. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `collection-02.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 ghost-mannequin product photograph of black wide-leg cargo trousers standing upright as if worn by an invisible body, front view, very relaxed wide straight legs pooling slightly at the hem, two large bellow cargo pockets at the thighs, adjustable drawcord hems, heavy matte black cotton twill with visible diagonal weave and tonal top-stitching. Centred, full length from waistband to hem, equal margins. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: soft overhead softbox with gentle side fill to sculpt the folds, soft contact shadow at the hem. Camera: straight-on, 90mm lens, f/11. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade with slightly lifted blacks and fine film grain, true-to-life fabric weave and stitching, photorealistic, no text, no logos, no watermark, no visible mannequin.
```

### `collection-03.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 e-commerce fashion photograph. A young woman with voluminous natural curly hair stands facing the camera with one hand lightly holding the hem of an oversized white cotton t-shirt that hangs past her hips; the tee is soft combed cotton jersey with a dropped shoulder and a small, abstract grey graphic on the chest (no readable text), paired with light-grey relaxed trousers. Expression calm and direct. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: large overhead softbox plus frontal fill, soft and even. Camera: eye level, 70mm lens, f/8, framed from just above the hair to mid-thigh, subject centred, top 8 percent of the frame empty. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `collection-04.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 e-commerce fashion photograph. A young man with a short buzz cut walks mid-stride toward camera-left, carrying a black nylon duffel bag slung over one shoulder, wearing a relaxed slate-blue-grey loopback cotton sweatshirt with raglan sleeves, ribbed collar and cuffs, the fabric showing a soft brushed surface, and dark grey sweatpants. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: large overhead softbox plus frontal fill, soft and even, tack-sharp with no motion blur. Camera: eye level, 70mm lens, f/8, framed from just above the head to mid-thigh, subject and bag centred within the frame, top 8 percent empty. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `collection-05.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 e-commerce fashion photograph. A young woman with straight shoulder-length auburn hair stands at a slight angle, one hand in the pocket of wide cream trousers, wearing a relaxed-fit lightweight cotton poplin button-up shirt in thin sage-green and white vertical stripes, sleeves loosely rolled to the forearm, collar open, the crisp poplin showing a fine, slightly translucent weave. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: large overhead softbox plus frontal fill, soft and even. Camera: eye level, 70mm lens, f/8, framed from just above the head to mid-thigh, subject centred, top 8 percent empty. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `collection-06.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 e-commerce fashion photograph. A young man with tousled black hair stands with his back half-turned, looking over his shoulder toward the camera, wearing a heavyweight oversized white cotton t-shirt whose back shows a bold abstract black graphic of geometric shapes (no letters, no readable text), with black relaxed trousers; the jersey looks thick and structured, holding its boxy shape. Background: seamless warm light-grey studio paper (#E8E7E1). Lighting: large overhead softbox plus frontal fill, soft and even. Camera: eye level, 70mm lens, f/8, framed from just above the head to mid-thigh, subject centred, top 8 percent empty. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

---

## Batch 3 — Curved carousel: Upgrade Your Wardrobe (section 03)

**Shared look:** a mix of moody still lifes and tight portraits in a near-monochrome black/white/grey palette. They display small and curved, so give each one a single bold subject and strong silhouette.

All nine: **target 3:4 · 900×1200 · fallback 3:4 or 9:16**

```
wardrobe-01: Vertical 3:4 still-life photograph of a black heavyweight cotton graphic t-shirt hanging from a simple wooden hanger against a deep charcoal-black wall, the tee printed with a large off-white abstract geometric graphic (no letters), single soft spotlight from above creating a gentle gradient on the wall, matte fabric texture with visible jersey knit, centred with margin around. Editorial streetwear campaign photography, monochrome palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.

wardrobe-02: Vertical 3:4 product photograph of a structured black pebbled-leather tote bag with long flat handles standing upright on a pale stone plinth, warm light-grey seamless backdrop (#E8E7E1), soft window light from the left with a long gentle shadow to the right, visible leather grain and stitched edges, bag centred filling 60 percent of the frame. Editorial streetwear campaign photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.

wardrobe-03: Vertical 3:4 portrait of a young man wearing a washed sage-green six-panel baseball cap and a black hoodie, looking slightly off-camera with a relaxed expression, head and shoulders, plain off-white backdrop, soft diffused daylight from the front-left, 85mm lens f/2.8, faded cotton cap texture visible, subject centred. Editorial streetwear campaign photography, muted earthy palette, soft matte grade, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.

wardrobe-04: Vertical 3:4 black-and-white close-up of a brushed stainless-steel analogue watch with a black dial on a man's wrist, the hand resting on the edge of a dark sleeve, strong side light from the right raking across the brushed metal and wrist hair, deep shadows, macro 100mm lens f/5.6, watch centred. High-contrast monochrome editorial photography, fine film grain, photorealistic, no text, no logos, no watermark.

wardrobe-05: Vertical 3:4 photograph of a black oversized t-shirt hanging alone on a thin brushed-steel clothing rail in a minimal concrete-walled showroom, pale grey wall, soft overhead daylight, the tee's dropped shoulders and matte heavyweight knit clearly visible, centred, generous negative space. Editorial streetwear campaign photography, monochrome palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.

wardrobe-06: Vertical 3:4 photograph of a hand holding up a chunky black leather and mesh sneaker with a thick sculpted sole, shot against a warm light-grey backdrop (#E8E7E1), soft studio light from above-left, visible suede overlays, mesh texture and stitching, sneaker centred and filling 60 percent of the frame. Editorial streetwear campaign photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.

wardrobe-07: Vertical 3:4 portrait of a young woman wearing a charcoal ribbed-knit beanie and a stone-grey crew-neck sweatshirt, three-quarter profile, eyes looking down, head and shoulders, plain sage-green backdrop (#7F8B80), soft key light from the left, 85mm lens f/2.8, chunky rib of the beanie in sharp detail, subject centred. Editorial streetwear campaign photography, muted earthy palette, soft matte grade, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.

wardrobe-08: Vertical 3:4 detail photograph of a black technical-nylon crossbody bag worn diagonally across the chest of a person in a grey hoodie, cropped from chin to waist, matte nylon with a subtle sheen, black webbing strap and matte metal buckle, warm light-grey backdrop, soft frontal light, 70mm lens f/5.6, bag centred. Editorial streetwear campaign photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.

wardrobe-09: Vertical 3:4 close-up detail of a washed mid-blue denim jacket, showing the chest pocket, copper-tone shank buttons and tonal top-stitching, the twill weave and fading clearly visible, folded collar at the top, soft daylight from the left, 100mm macro f/8, filling the frame. Editorial streetwear campaign photography, muted earthy palette, soft matte grade, fine film grain, photorealistic, no text, no logos, no watermark.
```

---

## Batch 4 — Why Choose Us (section 04)

### `why-01.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 low-angle street fashion photograph. A young man stands on a city pavement, shot from below at hip height looking up, wearing an oversized plain black heavyweight hoodie with the hood down, chest completely plain and free of any graphic (a label will overlay there), and black cargo trousers; he looks off to the side with a strong, confident expression. Behind him a pale overcast sky and the top edges of a modern concrete building, creating clean negative space. Lighting: soft diffused overcast daylight with gentle contrast, subtle rim light on the hood. Camera: 24mm lens, f/5.6, subject centred, head in the upper third. Fabric: dense matte cotton fleece with visible ribbing at the cuffs. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `why-02.jpg` · target 1:1 · 600×600 (generate 1024×1024) · fallback 1:1

```
Square 1:1 head-and-shoulders portrait of a young woman with a sleek low bun and a broad, genuine smile, wearing dark rectangular sunglasses and a black crew-neck tee, head turned slightly to camera-left, plain warm light-grey backdrop (#E8E7E1), soft frontal beauty-dish light, subtle reflection in the lenses, 85mm lens f/4, face centred filling 60 percent of the frame. Editorial streetwear campaign photography, muted earthy palette, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, photorealistic, no text, no logos, no watermark.
```

---

## Batch 5 — Built for the Streets bento (section 06)

### `lookbook-01.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 editorial fashion photograph of a young Black woman with a short natural afro and small gold hoop earrings, standing with arms loosely crossed, gaze slightly past the camera, wearing an oversized relaxed-fit cotton shirt with bold charcoal and white vertical stripes, sleeves pushed up, collar open, the crisp cotton showing structured folds. Plain warm off-white seamless backdrop (#F4F3EF). Lighting: soft daylight-balanced softbox from camera-right with a gentle shadow falling to the left. Camera: eye level, 70mm lens, f/5.6, framed from the top of the head to the waist, subject centred. Editorial streetwear campaign photography, muted earthy palette of sage, stone grey, warm off-white, charcoal and black, soft matte colour grade with slightly lifted blacks and fine film grain, natural skin texture with visible pores, true-to-life fabric weave and stitching, photorealistic, shot on a full-frame camera, no text, no logos, no watermark.
```

### `lookbook-02.jpg` · target 8:5 · 2400×1500 · fallback 16:9

```
Wide 8:5 product still-life photograph of a brushed stainless-steel smartwatch with a square face and a link bracelet, lying at a slight angle with the screen showing a large minimal digital time in white on black. The background is split by a clean diagonal line: the left part is a soft warm stone grey (#CFCCC6), the right part is pastel blush pink (#F5C8CB). Place the watch in the left-centre of the frame, roughly 25 to 50 percent across, and keep the right 40 percent of the frame as clean, empty blush-pink surface because a text card will overlay there. Lighting: soft overhead softbox with a crisp, short shadow beneath the watch, specular highlights along the brushed links. Camera: 45-degree overhead angle, 100mm macro lens, f/8. Editorial product photography, soft matte colour grade, fine film grain, photorealistic, no text other than the watch time digits, no logos, no watermark.
```

### `lookbook-03.jpg` · target 8:5 · 2400×1500 · fallback 16:9

```
Wide 8:5 product still-life photograph of a white cotton-twill six-panel baseball cap with a curved brim, resting at a three-quarter angle, the twill weave, stitched eyelets and top button clearly visible, a small plain tonal embroidered motif on the front (no letters). The background is split vertically: the left half a soft pale sky blue (#DCE6F3), the right half a warm off-white (#F4F3EF). Place the cap in the right-centre of the frame, roughly 55 to 85 percent across, and keep the left 40 percent of the frame as clean, empty surface because a text card will overlay there. Lighting: soft daylight from the right with a gentle, long shadow falling to the left. Camera: slightly elevated angle, 90mm lens, f/8. Editorial product photography, soft matte colour grade, fine film grain, photorealistic, no text, no logos, no watermark.
```

### `lookbook-04.jpg` · target 4:5 · 1200×1500 · fallback 3:4

```
Vertical 4:5 still-life photograph of a black leather biker-style jacket hanging from a bent-wood hanger on a hook against a warm tan-ochre plaster wall, hard late-afternoon sunlight from the right casting crisp window-shadow lines and a sharp shadow of the jacket on the wall, the leather showing natural grain, creases at the elbows and soft highlights on the silver zip, jacket centred with space above the hanger. Camera: eye level, 50mm lens, f/5.6. Editorial streetwear campaign photography, warm muted palette, soft matte colour grade with slightly lifted blacks and fine film grain, photorealistic, no text, no logos, no watermark.
```

---

## Batch 6 — Customer Feedback (section 07)

All three: **target 4:3 · 1600×1200 · fallback 4:3 or 16:9**. Black-and-white, high-key, with the subject in the **left-centre** and soft negative space on the right.

```
testimonial-01: Horizontal 4:3 black-and-white portrait of a young woman with short tightly coiled hair in three-quarter profile facing right, eyes closed or looking down, serene expression, bare shoulders and a simple black top, positioned in the left-centre of the frame with soft empty negative space on the right, plain bright white seamless backdrop, soft high-key light from the right with gentle shadow modelling on the face, 85mm lens f/4. Fine-art editorial monochrome photography, rich mid-tones, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.

testimonial-02: Horizontal 4:3 black-and-white portrait of a young man in his late twenties with a trimmed beard and short hair, wearing a dark overshirt, head turned in three-quarter view toward the right with a relaxed half-smile, positioned in the left-centre of the frame with soft empty negative space on the right, plain bright white seamless backdrop, soft high-key light from the right, 85mm lens f/4. Fine-art editorial monochrome photography, rich mid-tones, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.

testimonial-03: Horizontal 4:3 black-and-white portrait of a young South Asian woman with long dark hair worn loose over one shoulder, wearing a light crew-neck sweater, gentle smile, chin slightly raised, three-quarter view toward the right, positioned in the left-centre of the frame with soft empty negative space on the right, plain bright white seamless backdrop, soft high-key light from the right, 85mm lens f/4. Fine-art editorial monochrome photography, rich mid-tones, fine film grain, natural skin texture, photorealistic, no text, no logos, no watermark.
```

---

## Batch 7 — Newsletter & Footer (sections 08 & 09)

### `newsletter-01.jpg` · target 4:3 · 1600×1200 · fallback 4:3

```
Horizontal 4:3 fashion detail photograph cropped from the knees down: a person mid-stride stepping toward camera-left, wearing wide-leg cream wool-blend trousers with a sharp pressed crease and a softly flaring hem, and tan suede pointed-toe ankle boots with a sculpted block heel, suede nap and stitching clearly visible. Background and floor are one seamless warm sand-beige surface (#E6DED3) with no visible horizon line. Place the legs in the centre-right of the frame. Lighting: soft diffused key light from the left with a gentle soft shadow on the floor. Camera: low angle near floor level, 50mm lens, f/5.6. Editorial streetwear campaign photography, warm muted palette, soft matte colour grade with slightly lifted blacks and fine film grain, true-to-life fabric and suede texture, photorealistic, no text, no logos, no watermark.
```

### `footer-video-poster.jpg` · target 4:3 · 1200×900 · fallback 4:3 or 16:9

```
Horizontal 4:3 cinematic street photograph at blue hour: a young man seen from behind walks away from the camera down a quiet city street, wearing an oversized heather-grey heavyweight hoodie with the hood up and black cargo trousers. Wet asphalt reflects soft warm streetlights and cool ambient sky; shallow depth of field blurs distant buildings. He is centred in the frame and slightly small, with darker tones around the centre so a white play button reads clearly over it. 35mm lens, f/2. Cinematic editorial streetwear photography, muted desaturated palette of charcoal, slate and warm amber highlights, soft matte grade with lifted blacks and fine film grain, photorealistic, no text, no logos, no watermark.
```

### `brand-film.mp4` · 16:9 · 1920×1080 · 8 s · Flow video (Veo)

Generate this in Flow's video mode. You can use `hero-01.jpg` as the starting frame (*Frames to Video*) so the film matches the hero.

```
Cinematic 8-second streetwear brand film, 16:9. Opening on a young man in a black ribbed beanie and an oversized light-blue pinstripe shirt over a grey tee, seated on a light-oak stool in front of a seamless sage-green studio backdrop. The camera performs a slow, smooth dolly-in and gentle arc to the right while he rises from the stool, adjusts the open shirt collar and looks directly into the lens. Soft diffused key light from the left, subtle rim light, gentle floor shadow. Natural fabric movement: the poplin shirt sways and creases realistically. Muted earthy colour grade, lifted blacks, fine film grain, 24fps, shallow depth of field, calm confident mood. No text, no logos, no captions, no music cues on screen.
```

---

## Quick checklist

- [ ] Batch 1 — hero ×2 (+ optional cutout), avatars ×4
- [ ] Batch 2 — arrivals ×3, collection ×6
- [ ] Batch 3 — wardrobe ×9
- [ ] Batch 4 — why ×2
- [ ] Batch 5 — lookbook ×4
- [ ] Batch 6 — testimonials ×3
- [ ] Batch 7 — newsletter ×1, footer poster ×1, brand film (optional)

# RAWLINE

Storefront concept for RAWLINE, a heavyweight streetwear label. Plain HTML, CSS and JavaScript, with no framework and no build step.

| Page | File |
|---|---|
| Home | `index.html` |
| Shop (filter + sort) | `shop.html` |
| Product detail | `product.html?id=<product-id>` |
| Collections | `collections.html` |
| New arrivals | `new.html` |
| Our story | `about.html` |
| Contact + FAQs | `contact.html` |

- **Styles:** `css/styles.css`
- **Behaviour and the product catalogue:** `js/main.js` (the `PRODUCTS` list renders every product card and product page)
- **Images:** `assets/`, with extra product angles in `assets/products/<id>-2.jpg` and `-3.jpg`
- **Image briefs and prompts:** `docs/`

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Deploy

Netlify reads `netlify.toml`, copies the site files into `dist/`, and publishes that folder. Pushes that only change `docs/` or Markdown files are skipped.

## Before launch

The following are placeholders, not real data:

- product details and prices;
- customer reviews;
- the brand story and stats;
- contact details.

The contact and newsletter forms don't send anywhere yet; see the `TODO`s in `js/main.js`.

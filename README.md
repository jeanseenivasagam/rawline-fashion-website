# RAWLINE

**Live site: [Rawline - Fashion Website](https://rawline-fashion-website.netlify.app)**

RAWLINE is a storefront for a small streetwear label that makes heavyweight essentials: 420gsm hoodies, boxy tees and ripstop cargos. The look is closer to a magazine than a typical shop, with large type, muted colours and plenty of room around the photography.

The site has seven pages. You can filter the catalogue by category, sort it, open any product to pick a size, and add it to a bag that stays filled as you move between pages. It's written in plain HTML, CSS and JavaScript, with no frameworks, libraries or build step.

> RAWLINE is a concept brand. The products, prices, reviews and contact details are illustrative.

![RAWLINE homepage hero](docs/screenshots/01-home-hero.jpg)

## Screenshots

**Homepage: new arrivals and the AW26 lookbook.** The lookbook is a curved carousel you can drag or step through with the arrow keys.

![Homepage new arrivals and lookbook](docs/screenshots/02-home-editorial.jpg)

**Shop, filtered to Hoodies & Sweats.** Category filters update the URL (`shop.html?cat=hoodies`), so a filtered view can be linked to directly.

![Shop page with the hoodies filter active](docs/screenshots/03-shop-filter.jpg)

**Product page.** It shows a three-image gallery, a size picker, and expandable sections for fabric, fit, care and delivery.

![Product detail page for the Back Print Tee](docs/screenshots/04-product.jpg)

**Collections.** The core range and the current drop each get a photo grid and their own product row.

![Collections page](docs/screenshots/05-collections.jpg)

**On a phone.** The hero photo sits above the headline so the copy never covers a face, the two buttons stack, and the menu opens from the top bar.

![Mobile homepage, with the menu closed and open](docs/screenshots/06-mobile.jpg)

## Pages

| Page | What it does |
|---|---|
| [`index.html`](https://rawline-fashion-website.netlify.app) | Homepage: hero, new arrivals, lookbook carousel, the core range, customer reviews and newsletter sign-up |
| [`shop.html`](https://rawline-fashion-website.netlify.app/shop) | The full catalogue, with category filters and sorting by newest or price |
| [`product.html`](https://rawline-fashion-website.netlify.app/product?id=graphic-tee-white) | One page for every product: gallery, size selection, add to bag, fabric/fit/care details and "Complete the look" suggestions |
| [`collections.html`](https://rawline-fashion-website.netlify.app/collections) | The year-round core range and the current seasonal drop, each with a photo grid |
| [`new.html`](https://rawline-fashion-website.netlify.app/new) | Recent additions, newest first, plus a calendar of upcoming drops |
| [`about.html`](https://rawline-fashion-website.netlify.app/about) | How the brand started, how the clothes are made, and what customers can expect |
| [`contact.html`](https://rawline-fashion-website.netlify.app/contact) | Contact form, customer-care details, studio hours and FAQs |

## How it's built

- **HTML, CSS and vanilla JavaScript only.** There are no dependencies to install and nothing to compile.
- **One product list drives the shop.** Every product lives in a single array in `js/main.js`. The shop grid, product pages, new arrivals and collection rows are all rendered from it, so editing a product once updates it everywhere.
- **The bag persists.** It's saved in the browser's `localStorage`, so the count carries across pages and reloads.
- **Images hold their space.** Every image slot reserves its aspect ratio before the photo loads, so the page doesn't jump around. Images below the fold load lazily.
- **Responsive down to phone width.** The layouts adapt, the menu collapses, and product galleries become swipeable on small screens.
- **Accessible basics.** The pages use semantic landmarks, labelled controls, visible focus states and keyboard support, and they respect the reduced-motion setting.

## Project structure

```
.
├── index.html            Homepage
├── shop.html             Catalogue with filters and sorting
├── product.html          Product page (?id=<product-id>)
├── collections.html      Core range and current drop
├── new.html              New arrivals and upcoming drops
├── about.html            Brand story
├── contact.html          Contact form and FAQs
├── css/
│   └── styles.css        All styles
├── js/
│   └── main.js           Product list, bag, filters, carousel, forms
├── assets/               Photography
│   ├── products/         Back and detail shots for each product
│   └── icons/            Favicon and home-screen icons
├── docs/                 Photography briefs and README screenshots
├── favicon.ico
├── site.webmanifest
└── netlify.toml          Netlify publish settings
```

## Run it locally

You can open `index.html` directly in a browser. For the product pages and filter links to behave exactly as they do online, serve the folder over HTTP instead:

```sh
# Python 3
python -m http.server 8000

# or Node
npx serve .
```

Then open http://localhost:8000.

## Deployment

The site is hosted on Netlify and redeploys when site files change on `main`; pushes that only touch Markdown or `docs/` are skipped. `netlify.toml` publishes only the website files, so this README and the `docs/` folder aren't part of the live site.

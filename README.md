# GREEN PLUM — Flagship Storefront

A premium, mobile-first ecommerce website for **GREEN PLUM**, an Indian Triply stainless steel cookware brand. Built as a static single-page app so it can be hosted on GitHub Pages with no server.

The design language is deep forest green, warm ivory, champagne gold and charcoal, with Cormorant Garamond serif headings, Manrope body text, generous spacing and restrained motion.

---

## What is included

**Storefront**
- Cinematic hero, collections, bestsellers, Why Green Plum, pinned scroll-driven Triply layer explainer, craftsmanship, lifestyle, shop-by-category index, reviews, FAQ, brand story, newsletter and footer.
- Sticky header with desktop mega menus, mobile drawer, search overlay, account, wishlist and bag.
- Shop page with category pages, search, category chips, price range, in-stock filter, sorting and quick view.
- Product pages with gallery + full-screen lightbox, size variants, price/MRP/discount, stock states, quantity stepper, Add to Bag / Buy Now, PIN delivery checker, specs, shipping & returns, Triply explainer, frequently-bought-together bundle, reviews and related products. Mobile has a sticky add-to-bag bar.
- Cart drawer and cart page, discount codes, wishlist, checkout (UPI / card / net banking / COD), order confirmation, order tracking, printable GST invoice preview, account page and contact page.
- WhatsApp support links, newsletter signup and contact form.
- Honest reviews: no seeded reviews. A review is marked **Verified buyer** only when its email matches an order for that product saved in this browser. The homepage shows an honest empty state until verified reviews exist.

**Store Studio (preview admin) at `/admin`**
- Overview with live products, stock units, low-stock sizes, orders, order value, reviews, messages and subscribers.
- Products & stock editor: names, copy, visibility, bestseller flag, sizes, prices, MRP, stock, SKUs, dimensions, weights, images and lid/handle copy.
- Orders: view details and move status through Processing → Packed → Shipped → Delivered or Cancelled (cancelling restocks items).
- Offers: edit or add percent/flat discount codes.
- Inbox: contact messages and newsletter subscribers saved on this device.
- Settings: announcement, free-shipping threshold, shipping fee, COD fee, returns window, COD toggle, support email, WhatsApp number, support hours, seller state and GSTIN. Reset preview data.

**Routes**

| Path | Page |
| --- | --- |
| `/` | Home |
| `/shop`, `/shop/:category` | Collection / category |
| `/product/:slug` | Product |
| `/cart` | Bag |
| `/checkout` | Checkout |
| `/order/:id` | Order confirmation, tracking and invoice |
| `/track` | Track by order ID |
| `/wishlist` | Wishlist |
| `/account` | Account and order history |
| `/our-story` | Brand story |
| `/contact` | Contact |
| `/admin` | Store Studio preview admin |
| `*` | 404 |

---

## Tech stack

- Vite 7.1.5, React 19, TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion, GSAP ScrollTrigger, Lenis smooth scroll
- React Router 7 (`BrowserRouter` with basename from `VITE_BASE`)
- lucide-react icons
- Self-hosted Fontsource fonts (Cormorant Garamond + Manrope) — no external font requests
- No backend, database or third-party runtime dependency for the storefront

---

## Local development

Requires Node.js 20 or newer (Node 22 is used in the deploy workflow).

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ at http://127.0.0.1:4173
npm run typecheck  # tsc --noEmit
```

The npm scripts pass `--configLoader runner` to Vite. This avoids a Vite 7 config-loader hang seen on some newer Node versions and is safe on Node 20/22.

---

## Deploying to GitHub Pages

The repository includes `.github/workflows/deploy.yml` and a `package-lock.json`, so deployment is automatic.

1. Create a GitHub repository and push this project to the `main` branch.
2. In the repository, open **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab).
4. The workflow installs with `npm ci`, builds, uploads `dist/` and deploys it.

### Base path

The workflow detects the correct public path automatically:

- Repository named `<owner>.github.io` → `VITE_BASE=/`
- Any other repository → `VITE_BASE=/<repo-name>/`

To build locally for a project site:

```bash
VITE_BASE=/your-repo-name/ npm run build
```

For a custom domain, set `VITE_BASE=/` in the workflow build step (or repository variable) and configure the domain under **Settings → Pages → Custom domain**.

### Deep links and 404 handling

GitHub Pages does not rewrite unknown paths to `index.html`. The build therefore emits a `404.html` that redirects deep links such as `/product/...` or `/order/...` to `/?/product/...`, and `index.html` restores the real path before React starts. Do not delete `dist/404.html` or the restore script in `index.html`.

### Optional Razorpay key

Add a repository secret named `VITE_RAZORPAY_KEY_ID` to expose the public Razorpay Key ID at build time. Leave it unset to keep checkout in clearly labelled preview/demo mode.

---

## Environment variables

Copy `.env.example` to `.env` for local overrides.

| Variable | Default | Purpose |
| --- | --- | --- |
| `VITE_BASE` | `/` | Public base path. Set to `/<repo>/` for a GitHub project site. The workflow sets this automatically. |
| `VITE_RAZORPAY_KEY_ID` | empty | Public Razorpay Key ID. When set, non-COD orders open the Razorpay checkout window. When empty, non-COD orders are recorded as demo payments and no money is collected. |

Never put a Razorpay Key Secret, API key or other secret in this frontend or in a `VITE_` variable.

---

## Preview limitations — read before launch

This is a complete frontend, not a production commerce backend. Everything below is intentionally local and must be replaced or connected before accepting real orders.

- **Data is stored in the browser.** Cart, wishlist, orders, account, reviews, messages, subscribers, catalog edits and settings live in `localStorage` under `green-plum-store-v1`. Data is per browser/device, is not shared between customers, and is lost if the browser clears site data. Use **Store Studio → Settings → Reset preview data** to start fresh.
- **Payments are not live by default.** Without `VITE_RAZORPAY_KEY_ID`, checkout records a demo payment. Even with a Key ID, a client-side Razorpay checkout is not enough for production: verify the payment signature and process webhooks on a server, capture payments, and reconcile orders before fulfilment. COD orders are recorded only; nothing is dispatched.
- **No real order fulfilment.** Order status changes in `/admin` update only this browser. Order tracking is a local status timeline, not courier tracking.
- **Accounts are not secure authentication.** The account is a local preview profile created at checkout. Do not reuse it for real customer data.
- **Admin has no login.** `/admin` is a local preview tool. Do not expose real customer data through it.
- **Reviews are locally verified.** A review is marked verified when its email matches a local order for that product. This is a preview of the verified-buyer flow, not a server-verified purchase system.
- **Contact and newsletter forms do not send anything.** They save to local storage. Connect an email/helpdesk provider and a newsletter service before launch.
- **PIN delivery estimates are illustrative.** Replace the local serviceability logic in `src/lib/payments.ts` with a real courier/pincode API.
- **GST invoice is a preview document.** The invoice is generated in the browser as a printable HTML file. Invoice numbering, tax rates, HSN codes, seller details and legal wording must be reviewed by your accountant before use.
- **Product content is sample data.** Names, prices, MRP, stock, SKUs, dimensions, weights, HSN codes, specs, care instructions, shipping/returns wording, FAQs and brand story are placeholders to replace with verified information for your real SKUs.
- **Images are AI-generated placeholders.** The 17 WebP images in `public/images/` are illustrative and should be replaced with real product and lifestyle photography before launch.
- **Contact details are placeholders.** Replace `care@greenplum.in` and WhatsApp number `919876543210` in **Store Studio → Settings** (or `src/data/catalog.ts`) with real business details.
- **Policies are not separate legal pages.** Shipping & returns, care and FAQ content currently live on the homepage FAQ and product pages. Add reviewed Privacy Policy, Terms of Service, Shipping Policy, Return/Refund Policy and a complete Contact page with business details before launch.

---

## Replacing content

| What | Where |
| --- | --- |
| Categories, products, variants, prices, stock, SKUs, specs, FAQs, default settings and discount codes | `src/data/catalog.ts` |
| Product and lifestyle images | `public/images/` (keep the filenames or update paths in `catalog.ts` / Store Studio) |
| Brand story page copy | `src/pages/Story.tsx` |
| Homepage section copy | `src/pages/Home.tsx` |
| Footer links | `src/components/Footer.tsx` |
| SEO title, description, Open Graph tags | `index.html` and `src/lib/seo.ts` |
| Colours, typography and component styles | `src/index.css` |

After launch, most catalog, offer and settings changes can be made in **Store Studio** at `/admin`, but those edits are saved only in the browser that made them. For permanent changes, edit `src/data/catalog.ts` and rebuild.

For social sharing, update `og:image` in `index.html` to an absolute URL on your live domain.

---

## Project structure

```
.github/workflows/deploy.yml   GitHub Pages build + deploy
public/images/                 Product and lifestyle WebP images
public/favicon.svg             Favicon
src/
  App.tsx                      Routes, lazy loading, admin layout switch
  main.tsx                     Entry point
  index.css                    Tailwind theme, components, animations, Triply styles
  types.ts                     Domain types
  data/catalog.ts              Categories, products, FAQs, defaults
  store/StoreContext.tsx       localStorage store, cart, orders, reviews, admin actions
  lib/                         Assets, pricing, payments, invoice, scroll, SEO
  components/                  Header, Footer, drawers, search, product cards, Triply visual, UI
  pages/                       Home, Shop, Product, Cart, Checkout, Order, Wishlist, Account, Story, Contact, Admin, NotFound
vite.config.ts                 Base path, SPA 404 generation, chunk splitting
index.html                     Meta tags and GitHub Pages redirect restore
```

---

## Accessibility and motion

- Respects `prefers-reduced-motion`: Lenis smooth scroll, GSAP timelines and Framer Motion transitions are reduced or disabled.
- Keyboard support for menus, drawers, search, lightbox, FAQ accordions and forms, with Escape to close overlays.
- Visible focus styles, semantic landmarks, labelled controls and alt text on product imagery.
- Route-level code splitting, lazy images below the fold and self-hosted fonts keep the first load light.

---

## Notes

- No git commits, pushes or deployments were made while building this project.
- `dist/` is generated by `npm run build` and is ignored by git; the GitHub Actions workflow builds it fresh.
- The `sharp` dev dependency is available if you want to optimise or convert replacement images to WebP.

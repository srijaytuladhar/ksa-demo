# KSA (Korean Skin Aesthetic) storefront prototype

A front-end-only redesign of ksanep.com, built to be shown on a phone. Next.js 16 (App Router), React 19, TypeScript (strict) and Tailwind CSS 4. No backend, API keys or analytics. The built site never calls the old site.

## Run it

Needs Node.js 20.9 or newer.

```powershell
npm install
```

```powershell
npm run dev
```

Production build:

```powershell
npm run build
```

```powershell
npm run start
```

To try it on a phone on the same Wi-Fi, run the production build and open `http://<your-computer's-IP>:3000`. The dev server blocks its scripts for other devices unless you add the address to `allowedDevOrigins` in `next.config.ts`.

Checks:

```powershell
npm run lint
```

```powershell
npm run typecheck
```

## Deploy to Vercel

1. Commit the project and push it to a GitHub repository.
2. On vercel.com choose **Add New → Project** and import the repository. The detected Next.js settings work as they are.
3. Optional: set the environment variable `NEXT_PUBLIC_SITE_URL` to the address the client will see (for example `https://ksa-preview.vercel.app`). It is used for canonical links, Open Graph images and JSON-LD. Without it, Vercel's production URL is used.
4. Deploy.

Without GitHub, run `npx vercel` in the project folder and follow the prompts, then `npx vercel --prod`.

The whole site sends `noindex, nofollow`, so it will not compete with the live shop. Remove that (in `next.config.ts` and `app/layout.tsx`) only when this becomes the real site.

## Where things live

| Folder | What it holds |
| --- | --- |
| `app/` | Pages |
| `components/` | UI, grouped by area |
| `lib/catalog/` | The only code that reads catalogue data. Replace this folder to plug in a real API or inventory system |
| `lib/store/` | Cart and wishlist, saved in the browser |
| `lib/shop.ts` | Contact details and delivery fees |
| `data/catalog/` | The published catalogue (generated) |
| `data/raw/` | What was collected from the old site |
| `public/products/`, `public/brand/` | Images |
| `scripts/` | Content collection and preparation |

## Content scripts

These are already run; their output is committed with the project. You only need them to refresh content.

| Command | What it does |
| --- | --- |
| `npm run scrape` | Reads the old site, one request at a time, into `data/raw` and `public/products`. Responses are cached in `scripts/.cache` |
| `npm run catalog` | Merges `data/raw` with the edited copy in `scripts/editorial.ts` into `data/catalog` |
| `npm run assets` | Makes the logo, browser icon and hero image |

Product names, descriptions, benefits and directions are edited in `scripts/editorial.ts`. Which products are collected is set in `scripts/selection.ts`. Prices and stock are a snapshot taken when the scraper ran.

## What is mocked

| Area | In this prototype |
| --- | --- |
| Checkout | Locked sample details, then "No real order was placed". Real details are not collected, so a public copy does not look like phishing |
| Payment | Cash on delivery can be selected. Digital wallets show as "Coming soon". No gateway |
| Cart and wishlist | Saved in this browser only (localStorage). No accounts |
| Stock and prices | A fixed snapshot. `stockQuantity` is left empty; no quantities are invented |
| Orders, emails, messages | None. WhatsApp links open WhatsApp with a prefilled message |
| Favourites on the home page | The old site's "besties for this winter" picks, not sales data |
| Routine builder | Fixed preference lists in `lib/catalog/routines.ts`. Not medical advice |
| Delivery estimate | Compares Nepal time with the 10 AM cut-off. Ignores holidays and weekends |
| International shipping | "Coming soon" text only |

There are no reviews, ratings or sales figures anywhere, because none were available.

## Hero video

`public/videos/hero-serum.mp4` is [this Pexels clip](https://www.pexels.com/video/7607246/), free to use under the [Pexels licence](https://www.pexels.com/license/). It is generic footage, not KSA stock. It is skipped for visitors who prefer reduced motion or have data saver on.

## To confirm with the client

**Product facts**

- Purito TXA serum: the bottle label reads "TXA 6, Niacinamide 10, Retinal", but the old description says 5% niacinamide and 3% tranexamic acid.
- Huda Beauty powder "Amaretti": the old title says 310N, the description says 310G.
- numbuzin eye creams: the 20ml says "Retinal" and the 10ml says "Retinol". They are listed separately.
- The product copy was rewritten for clarity and needs approval.

**Business facts**

- "100% authentic" is the shop's own claim.
- Which digital wallets are accepted.
- The old privacy policy says cash on delivery only and mentions cookies and analytics, while the FAQ says wallets are accepted.
- Whether there are Terms and Refund policies. The old links went to the homepage, so there are no pages for them.
- Whether the YouTube link in the old footer should return. Facebook was left out as it pointed to facebook.com.

**Content that was missing or left out**

- No sales data, reviews or ratings.
- No benefits or directions for the Dior palette and the SKIN1004 tone-up sunscreen, and no directions for La Roche-Posay Hyalu B5. Those sections are hidden.
- Brand graphics carrying claims such as "#1 best seller" or "FDA approved" were not used.
- The old "Skincare Tools" category held most of the range. The tools page here is "Masks & treatments".
- The old eye care and hair care categories had two products each. Eye creams and got2b styling products were added to them.

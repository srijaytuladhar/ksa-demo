import Image from "next/image";
import Link from "next/link";
import { BottleRing } from "@/components/brand/bottle-ring";
import { Wave } from "@/components/brand/wave";
import { ProductCard } from "@/components/product/product-card";
import { ArrowIcon, CashIcon, ChevronIcon, InstagramIcon, SealIcon, TikTokIcon, TruckIcon } from "@/components/ui/icons";
import {
  getBrands,
  getCategories,
  getConcerns,
  getFeaturedProducts,
  getProductBySlug,
  getRoutines,
  ROUTINE_STEPS,
} from "@/lib/catalog";
import { FAQ } from "@/lib/content/faq";
import { defaultVariant } from "@/lib/product-utils";
import { DELIVERY, formatPrice, SHOP } from "@/lib/shop";
import { HeroVideo } from "@/components/site/hero-video";
import heroBottles from "@/public/brand/hero-bottles.webp";

const CONCERN_PICTURES: Record<string, string> = {
  pigmentation: "la-roche-posay-mela-b3-dark-spot-serum",
  acne: "la-roche-posay-effaclar-serum",
  ageing: "beauty-of-joseon-dynasty-cream",
  "eye-care": "numbuzin-no9-retinal-eye-cream",
  hair: "shiseido-fino-premium-touch-hair-mask",
};

export default async function HomePage() {
  const [concerns, categories, brands, favourites, routines] = await Promise.all([
    getConcerns(),
    getCategories(),
    getBrands(),
    getFeaturedProducts(10),
    getRoutines(),
  ]);
  const pictures = Object.fromEntries(
    await Promise.all(
      concerns.map(async (concern) => {
        const product = await getProductBySlug(CONCERN_PICTURES[concern.slug]);
        return [concern.slug, product && defaultVariant(product.variants).images[0]] as const;
      }),
    ),
  );
  const sampleRoutine = ROUTINE_STEPS.map((step) => ({ step, product: routines.ageing[step.key][0] }));

  return (
    <>
      {/* ------------------------------------------------ hero */}
      <section className="on-dark relative isolate overflow-hidden bg-deep text-white">
        <HeroVideo />
        <div className="shell relative z-10 grid items-center gap-8 pt-9 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-6 lg:pt-10">
          <div className="anim-settle text-center lg:pb-10 lg:text-left">
            <p className="eyebrow text-silver">Skincare · Haircare · Makeup</p>
            <h1 className="display mx-auto mt-3 max-w-[14ch] text-[clamp(2.625rem,1.4rem+5.2vw,4.75rem)] !leading-[1.02] lg:mx-0">
              In a market full of copies, buy the real one.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-silver lg:mx-0">
              Authentic Korean and international brands, from suppliers we research and check. Cash on delivery across
              Nepal.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/shop" className="btn bg-white text-navy hover:bg-mist">
                Shop authentic skincare <ArrowIcon width="18" height="18" />
              </Link>
              <Link href="/routine" className="btn border-white/50 hover:border-white hover:bg-white/10">
                Build my routine
              </Link>
            </div>
          </div>

          {/* Signature: the logo's ring of bottles, around bottles from the shelf. */}
          <div className="relative mx-auto aspect-square w-full max-w-[24rem] sm:max-w-[30rem] lg:max-w-[36rem]">
            <div className="anim-ring absolute inset-0">
              <BottleRing count={48} className="anim-turn size-full text-silver" />
            </div>
            <div className="absolute inset-[11%] rounded-full bg-[radial-gradient(circle_at_50%_35%,var(--color-white),var(--color-mist)_55%,var(--color-silver))]" />
            <div className="anim-settle absolute inset-x-[9%] top-[19%]">
              <Image
                src={heroBottles}
                alt="La Roche-Posay, COSRX and Medicube products from the KSA shelf"
                sizes="(min-width: 64rem) 30rem, (min-width: 30rem) 25rem, 80vw"
                preload
                fetchPriority="high"
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
        <Wave className="relative z-10 mt-4 text-porcelain lg:-mt-6" />
      </section>

      {/* ------------------------------------------------ concerns */}
      <section id="concerns" className="section shell !pt-10" aria-labelledby="concerns-title">
        <h2 id="concerns-title" className="h-section text-center">
          What are you working on?
        </h2>
        <ul className="mt-8 divide-y divide-line lg:grid lg:grid-cols-5 lg:gap-6 lg:divide-y-0">
          {concerns.map((concern) => (
            <li key={concern.slug}>
              <Link href={`/concern/${concern.slug}`} className="group flex items-center gap-4 py-3.5 lg:flex-col lg:py-0 lg:text-center">
                <span className="relative order-none size-20 shrink-0 overflow-hidden rounded-full bg-mist ring-1 ring-line ring-offset-4 ring-offset-porcelain transition-shadow group-hover:ring-2 group-hover:ring-blue sm:size-24 lg:size-40">
                  {pictures[concern.slug] && (
                    <Image
                      src={pictures[concern.slug]!.src}
                      alt=""
                      fill
                      sizes="(min-width: 64rem) 160px, 96px"
                      className={pictures[concern.slug]!.whiteBackground ? "object-contain p-2 mix-blend-multiply" : "object-cover"}
                    />
                  )}
                </span>
                <span className="min-w-0 flex-1 lg:mt-3">
                  <span className="display block text-[1.625rem]">{concern.name}</span>
                  <span className="block text-sm text-slate">{concern.description}</span>
                </span>
                <ArrowIcon className="shrink-0 text-blue lg:hidden" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ favourites */}
      <section className="section bg-white" aria-labelledby="favourites-title">
        <div className="shell flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow text-blue">Our picks this season</p>
            <h2 id="favourites-title" className="h-section mt-1">
              Winter favourites
            </h2>
          </div>
          <Link href="/shop" className="text-link inline-flex min-h-11 shrink-0 items-center">
            See all
          </Link>
        </div>
        <ul className="no-scrollbar mx-auto mt-7 flex max-w-[78rem] snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 py-1 sm:scroll-px-6 sm:gap-5 sm:px-6 lg:scroll-px-8 lg:px-8">
          {favourites.map((product) => (
            <li key={product.slug} className="w-[46vw] max-w-[17rem] shrink-0 snap-start sm:w-64">
              <ProductCard product={product} sizes="(min-width: 40rem) 256px, 46vw" />
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ routine */}
      <section className="section bg-mist" aria-labelledby="routine-title">
        <div className="shell grid items-center gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 id="routine-title" className="h-section">
              Five steps, in the right order
            </h2>
            <p className="mt-3 max-w-md text-slate">
              Pick what you are working on and we will line up a cleanser, toner, serum, moisturiser and sunscreen from
              the shelf. Add them all in one tap.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {concerns.slice(0, 3).map((concern) => (
                <li key={concern.slug}>
                  <Link href={`/routine?concern=${concern.slug}`} className="btn btn-outline !min-h-11 bg-white">
                    {concern.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <ol className="relative grid grid-cols-5 gap-2 sm:gap-4">
            <svg aria-hidden="true" viewBox="0 0 500 100" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-28 w-full text-wave sm:h-40">
              <path d="M0 62C80 20 150 20 250 50S420 80 500 34" fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {sampleRoutine.map(({ step, product }, index) => (
              <li key={step.key} className={`relative text-center ${["pt-5", "pt-0", "pt-3", "pt-8", "pt-2"][index]}`}>
                {product && (
                  <span className="relative mx-auto block aspect-square w-full max-w-28 overflow-hidden rounded-full border-2 border-white bg-white shadow-md">
                    <Image
                      src={product.image.src}
                      alt={`${product.brandName} ${product.name}`}
                      fill
                      sizes="(min-width: 40rem) 112px, 18vw"
                      className={product.image.whiteBackground ? "object-contain p-1.5" : "object-cover"}
                    />
                  </span>
                )}
                <span className="mt-2 block text-xs font-bold tabular-nums text-blue">{index + 1}</span>
                <span className="block text-[0.75rem] font-semibold leading-tight sm:text-sm">{step.name}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------ categories */}
      <section className="section shell" aria-labelledby="categories-title">
        <h2 id="categories-title" className="h-section">
          Shop by category
        </h2>
        <ul className="mt-6 grid border-t border-navy/20 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3">
          {categories.map((category) => (
            <li key={category.slug} className="border-b border-navy/20">
              <Link href={`/category/${category.slug}`} className="group flex min-h-16 items-center justify-between gap-3">
                <span className="display text-[1.75rem] group-hover:text-blue">{category.name}</span>
                <span className="flex items-center gap-2 text-sm tabular-nums text-slate">
                  {category.count}
                  <span className="sr-only"> products</span>
                  <ArrowIcon width="18" height="18" className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ brands */}
      <section className="section bg-white" aria-labelledby="brands-title">
        <div className="shell text-center">
          <h2 id="brands-title" className="h-section">
            Brands on the shelf
          </h2>
          <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-x-1 gap-y-1 sm:gap-x-4">
            {brands.map((brand) => (
              <li key={brand.slug}>
                <Link href={`/shop?brand=${brand.slug}`} className="display inline-flex min-h-11 items-center rounded-full px-3 text-[1.375rem] hover:bg-mist hover:text-blue sm:text-[1.625rem]">
                  {brand.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------ why KSA */}
      <div className="bg-white">
        <Wave className="text-navy" />
      </div>
      <section className="on-dark bg-navy pb-16 pt-8 text-white lg:pb-24" aria-labelledby="why-title">
        <div className="shell">
          <h2 id="why-title" className="h-section max-w-xl">
            Why order from KSA
          </h2>
          <div className="mt-9 grid gap-10 md:grid-cols-3 md:gap-8">
            <div>
              <SealIcon width="34" height="34" className="text-silver" />
              <h3 className="display mt-3 text-2xl">Authentic, always</h3>
              <p className="mt-2 text-silver">
                Fake and unreliable products are common in Nepal&rsquo;s beauty market. We source from suppliers we
                research and verify, and we would rather you ask before you buy.
              </p>
              <Link href="/about" className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Our story
              </Link>
            </div>
            <div>
              <TruckIcon width="34" height="34" className="text-silver" />
              <h3 className="display mt-3 text-2xl">Quick delivery</h3>
              <dl className="mt-2 space-y-3 text-silver">
                {Object.values(DELIVERY).map((zone) => (
                  <div key={zone.label}>
                    <dt className="font-semibold text-white">
                      {zone.label}: {formatPrice(zone.fee)}
                    </dt>
                    <dd>{zone.time}.</dd>
                  </div>
                ))}
              </dl>
              <Link href="/delivery" className="mt-2 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
                Delivery policy
              </Link>
            </div>
            <div>
              <CashIcon width="34" height="34" className="text-silver" />
              <h3 className="display mt-3 text-2xl">Pay when it arrives</h3>
              <p className="mt-2 text-silver">
                Cash on delivery, so you can order without worry. Digital wallets are welcome too. International shipping
                is coming soon.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ FAQ */}
      <section id="faq" className="section shell" aria-labelledby="faq-title">
        <div className="mx-auto max-w-3xl">
          <h2 id="faq-title" className="h-section">
            Questions, answered
          </h2>
          <div className="mt-6 border-t border-line">
            {FAQ.map((item) => (
              <details key={item.question} className="group border-b border-line">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-2 text-[1.0625rem] font-semibold [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronIcon className="shrink-0 text-blue transition-transform group-open:rotate-180" />
                </summary>
                <p className="pb-4 leading-relaxed text-slate">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ social */}
      <section className="shell pb-6" aria-labelledby="social-title">
        <h2 id="social-title" className="h-section text-center">
          See what is new
        </h2>
        <ul className="mx-auto mt-6 grid max-w-3xl gap-3 sm:grid-cols-2">
          {[
            { href: SHOP.instagram, name: "Instagram", handle: "@korean.skin.aesthetic", Icon: InstagramIcon },
            { href: SHOP.tiktok, name: "TikTok", handle: "@korean_skin_aesthetic", Icon: TikTokIcon },
          ].map(({ href, name, handle, Icon }) => (
            <li key={name}>
              <a href={href} target="_blank" rel="noreferrer" className="flex min-h-20 items-center gap-4 rounded-full border border-line bg-white px-6 hover:border-navy">
                <Icon width="30" height="30" />
                <span className="min-w-0">
                  <span className="display block text-2xl">{name}</span>
                  <span className="block truncate text-sm text-slate">{handle}</span>
                </span>
                <ArrowIcon className="ml-auto shrink-0 text-blue" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

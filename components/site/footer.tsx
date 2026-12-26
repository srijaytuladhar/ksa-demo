import Image from "next/image";
import Link from "next/link";
import { BottleRing } from "@/components/brand/bottle-ring";
import { Wave } from "@/components/brand/wave";
import { ChatIcon, InstagramIcon, MailIcon, TikTokIcon } from "@/components/ui/icons";
import { getCategories } from "@/lib/catalog";
import { SHOP, whatsappLink } from "@/lib/shop";
import logo from "@/public/brand/logo.png";

const SOCIAL = [
  { href: SHOP.instagram, label: "Instagram", Icon: InstagramIcon },
  { href: SHOP.tiktok, label: "TikTok", Icon: TikTokIcon },
  { href: whatsappLink("Hello KSA, I have a question."), label: "WhatsApp", Icon: ChatIcon },
  { href: `mailto:${SHOP.email}`, label: "Email", Icon: MailIcon },
];

export async function Footer() {
  const categories = await getCategories();
  const linkClass = "inline-flex min-h-11 min-w-11 items-center text-[0.9375rem] text-silver hover:text-white";

  return (
    <footer>
      <Wave className="text-deep" />
      <div className="on-dark overflow-hidden bg-deep pb-10 pt-8 text-white">
        <div className="shell grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="relative flex size-28 items-center justify-center rounded-full bg-white">
              <Image src={logo} alt="KSA Korean Skin Aesthetic" sizes="100px" className="h-auto w-[5.5rem]" />
              <BottleRing className="absolute -inset-4 size-36 text-silver opacity-50" />
            </div>
            <p className="mt-8 max-w-xs text-silver">
              Authentic Korean and international skincare, haircare and makeup. {SHOP.location}.
            </p>
            <ul className="-ml-2.5 mt-3 flex gap-1">
              {SOCIAL.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a href={href} className="icon-btn hover:!bg-white/10" aria-label={label} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Categories">
            <h2 className="eyebrow mb-2 text-white">Shop</h2>
            <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link href={`/category/${category.slug}`} className={linkClass}>
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Information">
            <h2 className="eyebrow mb-2 text-white">Help</h2>
            <ul className="grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {[
                ["/routine", "Routine builder"],
                ["/delivery", "Delivery policy"],
                ["/#faq", "FAQ"],
                ["/about", "About us"],
                ["/contact", "Contact"],
                ["/wishlist", "Wishlist"],
                ["/privacy", "Privacy policy"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={linkClass}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="shell mt-10">
          <p className="border-t border-white/20 pt-6 text-sm text-silver">
            © {SHOP.fullName}. Prototype store: no real orders are placed or paid for here.
          </p>
        </div>
      </div>
    </footer>
  );
}

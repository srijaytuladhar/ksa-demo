import type { Metadata } from "next";
import { ContentPage } from "@/components/site/content-page";
import { ArrowIcon, ChatIcon, InstagramIcon, MailIcon, TikTokIcon } from "@/components/ui/icons";
import { SHOP, whatsappLink } from "@/lib/shop";

const description = `Message KSA on WhatsApp, email or Instagram. ${SHOP.location}.`;

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact KSA", description },
};

const WAYS = [
  { name: "WhatsApp", detail: SHOP.whatsappDisplay, href: whatsappLink("Hello KSA, I have a question."), Icon: ChatIcon },
  { name: "Email", detail: SHOP.email, href: `mailto:${SHOP.email}`, Icon: MailIcon },
  { name: "Instagram", detail: "@korean.skin.aesthetic", href: SHOP.instagram, Icon: InstagramIcon },
  { name: "TikTok", detail: "@korean_skin_aesthetic", href: SHOP.tiktok, Icon: TikTokIcon },
];

export default function ContactPage() {
  return (
    <ContentPage title="Contact" path="/contact" intro="Ask about a product, an order or what suits your skin. We are happy to help.">
      <div className="space-y-3">
        {WAYS.map(({ name, detail, href, Icon }) => (
          <a
            key={name}
            href={href}
            {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
            className="flex min-h-20 items-center gap-4 rounded-2xl border border-line bg-white px-5 py-3 hover:border-navy"
          >
            <Icon width="28" height="28" />
            <span className="min-w-0">
              <span className="display block text-2xl">{name}</span>
              <span className="block break-words text-slate">{detail}</span>
            </span>
            <ArrowIcon className="ml-auto shrink-0 text-blue" />
          </a>
        ))}
      </div>
      <h2>Where we are</h2>
      <p>{SHOP.location}.</p>
    </ContentPage>
  );
}

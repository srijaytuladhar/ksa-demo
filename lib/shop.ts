/** Shop facts supplied by the client. Change them here, once. */
export const SHOP = {
  name: "KSA",
  fullName: "Korean Skin Aesthetic",
  location: "Balaju, Kathmandu, Nepal",
  email: "koreanskinaesthetic@gmail.com",
  whatsapp: "9779803727238",
  whatsappDisplay: "+977 980-3727238",
  instagram: "https://www.instagram.com/korean.skin.aesthetic",
  tiktok: "https://www.tiktok.com/@korean_skin_aesthetic",
} as const;

export type DeliveryZone = "valley" | "outside";

export const DELIVERY: Record<DeliveryZone, { label: string; fee: number; time: string }> = {
  valley: {
    label: "Inside Kathmandu Valley",
    fee: 100,
    time: "Same day if confirmed before 10 AM, otherwise 1–2 business days",
  },
  outside: {
    label: "Outside the valley",
    fee: 150,
    time: "Usually next day, up to 3 business days for remote areas",
  },
};

export const formatPrice = (amount: number) => `Rs ${amount.toLocaleString("en-US")}`;

export const whatsappLink = (message: string) =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(message)}`;

export const siteUrl = () =>
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

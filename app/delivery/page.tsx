import type { Metadata } from "next";
import { ContentPage } from "@/components/site/content-page";
import { DELIVERY, formatPrice, whatsappLink } from "@/lib/shop";

const description = "Delivery across Nepal: Rs 100 inside Kathmandu Valley, Rs 150 outside. Cash on delivery.";

export const metadata: Metadata = {
  title: "Delivery policy",
  description,
  alternates: { canonical: "/delivery" },
  openGraph: { title: "Delivery policy", description },
};

export default function DeliveryPage() {
  return (
    <ContentPage title="Delivery policy" path="/delivery" intro="We deliver across Nepal through trusted courier partners, and pack every order to travel safely.">
      <h2>Charges and timing</h2>
      <dl className="grid gap-3 sm:grid-cols-2">
        {Object.values(DELIVERY).map((zone) => (
          <div key={zone.label} className="rounded-2xl border border-line bg-white p-5">
            <dt className="font-semibold">{zone.label}</dt>
            <dd className="text-3xl font-bold tabular-nums">{formatPrice(zone.fee)}</dd>
            <dd className="mt-2 text-slate">{zone.time}.</dd>
          </div>
        ))}
      </dl>
      <h2>Inside Kathmandu Valley</h2>
      <p>
        This covers Kathmandu, Lalitpur and Bhaktapur. Orders confirmed before 10 AM are generally eligible for same-day
        delivery. Later confirmations may take 1 to 2 business days, depending on workload and how easy the location is
        to reach.
      </p>
      <h2>Outside the valley</h2>
      <p>
        Timing varies with district, road conditions, weather, transport and courier operations. Most parcels arrive the
        following day where roads and courier links allow, and some remote places need up to 3 business days. Home
        delivery is available where courier stations or delivery networks operate.
      </p>
      <h2>Helping your parcel arrive</h2>
      <p>
        Please give accurate contact details, your full address and when you are available. Delivery times are estimates
        and can be affected by things outside our control, such as public holidays, strikes, weather or transport
        problems.
      </p>
      <h2>International shipping</h2>
      <p>Coming soon.</p>
      <p>By ordering from KSA you agree to these terms on delivery times, charges, courier handling and availability.</p>
      <p>
        <a className="text-link inline-flex min-h-11 items-center" href={whatsappLink("Hello KSA, I have a delivery question.")} target="_blank" rel="noreferrer">
          Ask about delivery on WhatsApp
        </a>
      </p>
    </ContentPage>
  );
}

import type { Metadata } from "next";
import { ContentPage } from "@/components/site/content-page";
import { SHOP } from "@/lib/shop";

const description = "How KSA collects, uses and protects your information.";

export const metadata: Metadata = {
  title: "Privacy policy",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: { title: "Privacy policy", description },
};

export default function PrivacyPage() {
  return (
    <ContentPage
      title="Privacy policy"
      path="/privacy"
      intro="Your privacy, security and trust matter to us. This explains what we collect, how we use it and how we protect it."
    >
      <p className="rounded-2xl border border-line bg-white p-4">
        <strong>About this prototype:</strong> it has no accounts, analytics or payment system. Your cart and wishlist
        stay in your own browser, and the checkout form sends nothing.
      </p>
      <p>
        By using our website, buying from us or contacting us, you acknowledge that you have read and agreed to this
        policy. If you do not agree with any part of it, please stop using the website and services.
      </p>

      <h2>About KSA</h2>
      <p>
        KSA: Korean Skin Aesthetic imports and resells authentic skincare and wellness products from Korea, Europe, the
        USA and other verified international suppliers.
      </p>

      <h2>Information we collect</h2>
      <p>When you use the website, order or contact us, we may collect:</p>
      <ul>
        <li>Full name</li>
        <li>Mobile number</li>
        <li>Email address</li>
        <li>Shipping and billing address</li>
        <li>Payment details, processed securely through payment partners</li>
        <li>Social media usernames, when you contact us there</li>
        <li>Anything you choose to send through forms, messages, reviews or enquiries</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>Processing, confirming and delivering orders</li>
        <li>Customer support and answering questions</li>
        <li>Improving the website and your experience, including recommendations</li>
        <li>Sending updates about products, offers or services</li>
        <li>Preventing fraud and misuse, and keeping the website secure</li>
        <li>Internal research and analytics</li>
      </ul>
      <p>We only collect what we need to run the business well and improve your experience.</p>

      <h2>Authenticity</h2>
      <p>
        We source products through careful research and verified suppliers. Manufacturers may occasionally change
        packaging, ingredients or formulas without notice.
      </p>

      <h2>Payment</h2>
      <p>
        At present the website takes cash on delivery only, so you can buy with confidence. We may add online payment
        later. KSA will not directly store sensitive details such as full card numbers or banking credentials unless
        specifically needed to verify a payment. Please make sure the payment information you give is accurate and
        authorised.
      </p>

      <h2>Delivery</h2>
      <p>
        We share the details needed for delivery with trusted courier and logistics partners. Delivery times may vary
        with location, courier, weather, customs, public holidays or unforeseen circumstances.
      </p>

      <h2>Marketing</h2>
      <p>With your consent or interaction, we may send offers, product launches, discounts and campaigns.</p>

      <h2>Cookies</h2>
      <p>
        The website may use cookies, analytics tools and similar technology to improve how it works, remember your
        preferences and understand traffic.
      </p>

      <h2>Sharing information</h2>
      <p>
        We do not sell, trade or rent personal information. We may share it with shipping partners, payment providers,
        hosting and technical providers, and legal authorities when the law requires. They are expected to keep it
        confidential and use it only for authorised purposes.
      </p>

      <h2>Security</h2>
      <p>
        We use commercially reasonable measures against unauthorised access, misuse, alteration, disclosure and loss. No
        online transmission or storage can be guaranteed completely secure.
      </p>

      <h2>Your part</h2>
      <p>
        Please give accurate information, keep your account details private and secure your devices. KSA is not
        responsible for losses caused by unauthorised account access resulting from customer negligence.
      </p>

      <h2>Other websites</h2>
      <p>Our website and social pages may link elsewhere. Please read those sites&rsquo; own privacy policies.</p>

      <h2>Using products</h2>
      <p>
        Skincare affects people differently depending on skin type, allergies, medical conditions and habits. Check
        ingredients carefully and patch test before use. KSA is not liable for reactions caused by misuse, allergies, not
        reviewing ingredients or improper application.
      </p>

      <h2>Children</h2>
      <p>
        Our services are not aimed at children below the age permitted by law, and we do not knowingly collect their
        information without a parent or guardian&rsquo;s consent. A parent or guardian can contact us to have it removed.
      </p>

      <h2>Intellectual property</h2>
      <p>
        Logos, graphics, text, product images, branding and design associated with KSA are protected and may not be
        copied or used without permission.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update this policy without prior notice. New versions are posted on this page, so please check back.
        Questions can go to{" "}
        <a className="text-link" href={`mailto:${SHOP.email}`}>
          {SHOP.email}
        </a>
        .
      </p>
    </ContentPage>
  );
}

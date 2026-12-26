import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "@/components/site/content-page";

const description = "KSA imports and resells authentic Korean and international skincare from verified suppliers.";

export const metadata: Metadata = {
  title: "About us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About KSA", description },
};

export default function AboutPage() {
  return (
    <ContentPage
      title="About us"
      path="/about"
      intro="We are KSA, Korean Skin Aesthetic. We started because shopping for skincare should not mean wondering whether it is real."
    >
      <h2>Why we exist</h2>
      <p>
        Counterfeit and unreliable beauty products have become common in Nepal. We want to be a place where you can shop
        with confidence, knowing what arrives is genuine and carefully sourced.
      </p>
      <h2>What we do</h2>
      <p>
        We import and resell authentic skincare and wellness products, researched carefully and bought from verified
        suppliers. From Korean skincare to well-known international brands, we choose what we bring in and aim to offer
        it at a very reasonable price.
      </p>
      <h2>What you can expect</h2>
      <p>
        Skincare is personal. You deserve transparency, reliability and products you can trust, with service that makes
        you want to come back. Whether you are just starting out or already know exactly what you like, we are glad to
        help.
      </p>
      <p>Thank you for supporting KSA.</p>
      <p>
        <Link href="/shop" className="btn btn-primary">
          Shop the shelf
        </Link>
      </p>
    </ContentPage>
  );
}

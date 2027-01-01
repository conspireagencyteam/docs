import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FEATURES, getFeature } from "@/lib/features";
import { site } from "@/lib/site";
import { LADDER_SUMMARY, OVERAGE_CENTS, planLine } from "@/lib/plans";
import { LivePage } from "@/components/marketing/LiveSection";
import Pricing from "@/components/marketing/Pricing";
import RelatedArticles from "@/components/marketing/RelatedArticles";
import type React from "react";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ feature: f.slug }));
}

export async function generateMetadata(props: { params: Promise<{ feature: string }> }): Promise<Metadata> {
  const { feature } = await props.params;
  const f = getFeature(feature);
  if (!f) notFound();
  const meta = META[f.slug];
  return {
    title: meta?.title ?? `${f.name} for Shopify`,
    description: meta?.description ?? f.pitch,
    alternates: { canonical: `/${f.slug}` },
  };
}

/**
 * Search titles and descriptions for the modules people compare apps for, in the
 * words assistants add to their searches (2026, pricing, fees, alternatives).
 */
const META: Record<string, { title: string; description: string }> = {
  subscriptions: {
    title: "Shopify subscription app with no transaction fees: pricing and features (2026)",
    description: `Bonde subscriptions for Shopify: subscribe and save, a customer portal to skip, swap and pause, failed payment retries and cancel offers, with no transaction fees. ${LADDER_SUMMARY} Compared with Recharge, Skio and Appstle.`,
  },
  bundles: {
    title: "Shopify bundle app: build-a-box, packs and bundle subscriptions (2026)",
    description:
      "Bonde bundles for Shopify: fixed packs, mix-and-match sets and build-a-box with tiered discounts, free and unlimited, with bundle subscriptions on paid plans. Features and pricing.",
  },
  loyalty: {
    title: "Shopify loyalty program with store credit rewards and referrals (2026)",
    description: `Bonde loyalty for Shopify: rewards and referrals paid in Shopify store credit, on orders, subscription renewals and milestones, with no points to convert. ${LADDER_SUMMARY}`,
  },
};

const PRICING_LEAD: Record<string, string> = {
  bundles: "Every bundle type is on the free plan: unlimited bundles and unlimited products, with no revenue cap. Paid plans add subscriptions, loyalty and referrals.",
  subscriptions: `Subscriptions start on Bonde Pro: ${planLine("pro")}, ${OVERAGE_CENTS} cents for each extra one, and no percentage of your orders at any size.`,
  upsells: "Upsells on every surface are on the free plan, with no session caps and no revenue caps. Paid plans add subscriptions, loyalty and referrals.",
  loyalty: `Loyalty and referrals come with every paid plan, from $${site.proPrice} a month, with unlimited members and B2B and DTC included.`,
  tracking: "Branded tracking pages are on the free plan, with unlimited tracked orders. Delivery-update emails come with every paid plan.",
};

/** Articles that answer a question about this module, in the order shown. A slug with no article is skipped. */
const RELATED_ARTICLES: Record<string, string[]> = {
  subscriptions: [
    "best-shopify-subscription-app",
    "does-shopify-have-its-own-subscription-app",
    "best-recharge-alternatives-shopify-subscriptions",
    "shopify-subscription-apps-no-transaction-fees",
    "shopify-subscription-customer-portal-skip-swap-pause",
    "shopify-subscription-apps-failed-payment-retries",
    "shopify-build-a-box-subscription-apps",
    "shopify-app-bundles-subscriptions-upsells-in-one",
  ],
  bundles: ["best-shopify-bundle-apps-free-plan", "shopify-build-a-box-subscription-apps", "shopify-app-bundles-subscriptions-upsells-in-one"],
  upsells: ["shopify-app-bundles-subscriptions-upsells-in-one"],
  loyalty: ["shopify-loyalty-program-store-credit", "shopify-app-bundles-subscriptions-upsells-in-one"],
};

/** The paragraph above the article cards: the comparisons, linked in plain words. */
const RELATED_INTRO: Record<string, React.ReactNode> = {
  subscriptions: (
    <>
      Choosing a subscription app? Start with{" "}
      <Link href="/articles/best-shopify-subscription-app">the best Shopify subscription app for each kind of store</Link>,
      then read the{" "}
      <Link href="/articles/best-recharge-alternatives-shopify-subscriptions">best Recharge alternatives for Shopify</Link>{" "}
      with their pricing and fees, the{" "}
      <Link href="/articles/shopify-subscription-apps-no-transaction-fees">subscription apps with no transaction fees</Link>, or
      put Bonde side by side with <Link href="/compare/recharge">Recharge</Link>,{" "}
      <Link href="/compare/skio">Skio</Link> and <Link href="/compare/appstle">Appstle</Link>: their plans today, what
      each costs at your size and how your subscribers move across.
    </>
  ),
  bundles: (
    <>
      Comparing bundle apps? See the{" "}
      <Link href="/articles/best-shopify-bundle-apps-free-plan">best Shopify bundle apps in 2026</Link> and what each free
      plan includes, the{" "}
      <Link href="/articles/shopify-build-a-box-subscription-apps">build-a-box subscription apps compared</Link> and{" "}
      <Link href="/articles/shopify-app-bundles-subscriptions-upsells-in-one">
        one app for bundles, subscriptions and upsells
      </Link>
      . Selling bundles on subscription and moving from another app? See Bonde against{" "}
      <Link href="/compare/recharge">Recharge</Link>, <Link href="/compare/skio">Skio</Link> and{" "}
      <Link href="/compare/appstle">Appstle</Link>, or the{" "}
      <Link href="/articles/best-recharge-alternatives-shopify-subscriptions">best Recharge alternatives in 2026</Link>.
    </>
  ),
  loyalty: (
    <>
      Comparing loyalty apps? See the{" "}
      <Link href="/articles/shopify-loyalty-program-store-credit">Shopify loyalty apps that reward with store credit</Link>
      , their pricing and features side by side.
    </>
  ),
};

/**
 * One marketing page per module, assembled from the live theme's sections
 * (content/site/<slug>) with the shared Free/Pro pricing block in place of
 * the store's old Starter/Growth/Plus section, right before the FAQ, and the
 * articles that compare apps for that module right before the pricing.
 */
export default async function FeaturePage(props: { params: Promise<{ feature: string }> }) {
  const { feature } = await props.params;
  const f = getFeature(feature);
  if (!f) notFound();
  return (
    <LivePage
      page={f.slug}
      before={{
        faq: (
          <>
            <RelatedArticles slugs={RELATED_ARTICLES[f.slug] ?? []} intro={RELATED_INTRO[f.slug]} />
            <Pricing lead={PRICING_LEAD[f.slug]} />
          </>
        ),
      }}
    />
  );
}

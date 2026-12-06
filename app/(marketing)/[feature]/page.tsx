import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURES, getFeature } from "@/lib/features";
import { site } from "@/lib/site";
import { OVERAGE_CENTS, planLine } from "@/lib/plans";
import { LivePage } from "@/components/marketing/LiveSection";
import Pricing from "@/components/marketing/Pricing";
import RelatedArticles from "@/components/marketing/RelatedArticles";

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURES.map((f) => ({ feature: f.slug }));
}

export async function generateMetadata(props: { params: Promise<{ feature: string }> }): Promise<Metadata> {
  const { feature } = await props.params;
  const f = getFeature(feature);
  if (!f) notFound();
  return {
    title: `${f.name} for Shopify`,
    description: f.pitch,
    alternates: { canonical: `/${f.slug}` },
  };
}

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
    "shopify-subscription-apps-no-transaction-fees",
    "shopify-subscription-customer-portal-skip-swap-pause",
    "shopify-subscription-apps-failed-payment-retries",
    "shopify-build-a-box-subscription-apps",
    "shopify-app-bundles-subscriptions-upsells-in-one",
  ],
  bundles: ["shopify-build-a-box-subscription-apps", "shopify-app-bundles-subscriptions-upsells-in-one"],
  upsells: ["shopify-app-bundles-subscriptions-upsells-in-one"],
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
            <RelatedArticles slugs={RELATED_ARTICLES[f.slug] ?? []} />
            <Pricing lead={PRICING_LEAD[f.slug]} />
          </>
        ),
      }}
    />
  );
}

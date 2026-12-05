import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURES, getFeature } from "@/lib/features";
import { site } from "@/lib/site";
import { OVERAGE_CENTS, planLine } from "@/lib/plans";
import { LivePage } from "@/components/marketing/LiveSection";
import Pricing from "@/components/marketing/Pricing";
import Link from "next/link";
import { articleDateLabel, articles } from "@/lib/articles";
import { Arrow, Eyebrow, Section } from "@/components/marketing/CompareBlocks";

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

function RelatedArticles({ slug }: { slug: string }) {
  const list = (RELATED_ARTICLES[slug] ?? [])
    .map((s) => articles.getPage([s]))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));
  if (list.length === 0) return null;
  return (
    <Section tight>
      <div className="bx-compare__head">
        <Eyebrow>COMPARED PLAINLY</Eyebrow>
        <h2 className="bonde-h2">How the Shopify apps compare</h2>
      </div>
      <div className="bx-compare__cards">
        {list.map((a) => (
          <Link key={a.url} href={a.url} className="bx-compare__card">
            <strong>{a.data.title}</strong>
            {a.data.description ? <span>{a.data.description}</span> : null}
            <span>{articleDateLabel(a.data.date)}</span>
            <span className="bonde-cta">
              READ
              <Arrow />
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}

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
            <RelatedArticles slug={f.slug} />
            <Pricing lead={PRICING_LEAD[f.slug]} />
          </>
        ),
      }}
    />
  );
}

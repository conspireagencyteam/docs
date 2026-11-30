/**
 * Central site configuration. `url` drives canonical URLs, Open Graph tags,
 * sitemap, and robots; override with NEXT_PUBLIC_SITE_URL if needed.
 *
 * This project serves BOTH getbonde.com (marketing pages at the root) and the
 * merchant docs (mounted at /docs). www.getbonde.com is the serving host: the
 * apex and docs.getbonde.com both 308 to it (see next.config.mjs), so every
 * canonical, sitemap and robots URL uses www.
 */
export const site = {
  name: "Bonde",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.getbonde.com",
  description:
    "Best-in-class Shopify subscriptions without the transaction fees. One app for the whole customer journey: subscriptions, cross-sells and loyalty rewards.",
  // SEO title for the marketing home page.
  homeTitle: "Bonde: Best-in-Class Shopify Subscriptions, No Transaction Fees",
  // SEO title for the docs home page (the visible H1 stays short).
  docsTitle: "Bonde Docs: Bundles, Subscriptions, Upsells & Loyalty for Shopify",
  docsPath: "/docs",
  appStoreUrl: "https://apps.shopify.com/bonde-subscription-upsells",
  supportEmail: "support@conspireagency.com",
  instagramUrl: "https://instagram.com/getbonde",
  agencyUrl: "https://conspireagency.com",
  /** Public Pro price, USD per 30 days: where paid plans start. The whole ladder is lib/plans.ts. */
  proPrice: 15,
} as const;

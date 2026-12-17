/**
 * Competitor comparison pages (getbonde.com/compare/<slug>).
 *
 * Every price here is copied from the competitor's Shopify App Store listing
 * on PRICES_CHECKED and must be re-checked monthly (and whenever an ad
 * points at these pages). Say plainly where Bonde is not the cheapest:
 * the pages are for merchants deciding to switch, and a wrong number costs
 * a refund and a review. Migration claims must match what the Bonde
 * importer actually does (see /docs/subscriptions/migrating).
 */

import { METERED_PLANS, OVERAGE_CENTS, TRIAL_DAYS } from "@/lib/plans";

export const PRICES_CHECKED = "2026-12-17";
export const PRICES_CHECKED_LABEL = "17 December 2026";

export interface PlanRow {
  name: string;
  price: string;
  fees: string;
  note?: string;
}

export interface Competitor {
  slug: string;
  name: string;
  /** Listing URL the prices were copied from. */
  source: string;
  tagline: string;
  plans: PlanRow[];
  /**
   * Monthly cost for a store with `subs` subscribers renewing monthly at
   * `aov` per order. null = custom/enterprise pricing only.
   */
  monthlyCost: (subs: number, aov: number) => { plan: string; cost: number } | null;
  /** How their subscribers come across (must match the importer). */
  migration: string[];
  /** Where the competitor is the better or cheaper choice. */
  honest: string[];
  faqs: { q: string; a: string }[];
}

const count = (n: number) => n.toLocaleString("en-US");

/** Bonde's own rows in each plan table, from lib/plans.ts. */
export const BONDE_PLANS: PlanRow[] = METERED_PLANS.map((p, i) => ({
  name: `Bonde ${p.name}`,
  price: `$${p.price} / month`,
  fees: "None",
  note:
    `${count(p.included)} active subscriptions included, then ${OVERAGE_CENTS} cents for each extra one.` +
    (i === 0 ? ` ${TRIAL_DAYS}-day free trial. Loyalty, referrals, bundles and upsells included on every plan.` : ""),
}));

const round = (n: number) => Math.round(n * 100) / 100;

export const COMPETITORS: Competitor[] = [
  {
    slug: "recharge",
    name: "Recharge",
    source: "https://apps.shopify.com/subscription-payments",
    tagline: "Recharge takes a cut of every renewal. Bonde starts at $15 a month and never takes a percentage of your sales.",
    plans: [
      { name: "Starter", price: "$149 / month", fees: "1.50% + 20¢ per transaction", note: "60-day free trial" },
      {
        name: "Scale",
        price: "$499 / month",
        fees: "1.25% + 20¢ per transaction",
        note: "Adds hands-on implementation, customizable bundles and a JavaScript SDK",
      },
    ],
    monthlyCost: (subs, aov) => {
      const gmv = subs * aov;
      const starter = 149 + gmv * 0.015 + subs * 0.2;
      const scale = 499 + gmv * 0.0125 + subs * 0.2;
      return starter <= scale ? { plan: "Starter", cost: round(starter) } : { plan: "Scale", cost: round(scale) };
    },
    migration: [
      "Create an Admin API token in Recharge (Tools & apps → API tokens), or reuse the Recharge connection you already have in Bonde.",
      "Bonde reads your active subscriptions, with each subscriber's products, price, schedule, next charge date and shipping address.",
      "On Shopify Checkout, subscribers keep the card they already saved. Cards on Recharge's legacy checkout can carry over too, if that Stripe, Braintree or Authorize.net account is connected to Shopify. Anyone left without a card gets an email asking them to add one.",
      "Cancel your Recharge account before Bonde's first renewal date. Uninstalling alone doesn't stop Recharge charges.",
    ],
    honest: [
      "Recharge has a larger integration marketplace, and its Scale plan adds hands-on implementation, a JavaScript SDK and a Storefront API. If your store depends on those, weigh that before switching.",
      "Recharge's Starter plan has a 60-day free trial. Bonde's trial is 14 days.",
    ],
    faqs: [
      {
        q: "What does Recharge charge now?",
        a: "As of 17 December 2026, Recharge's Shopify App Store listing shows Starter at $149 a month plus 1.50% + 20¢ per transaction, and Scale at $499 a month plus 1.25% + 20¢ per transaction. Older figures you'll see quoted around the web are out of date.",
      },
      {
        q: "Will my subscribers need to sign up again?",
        a: "No. Bonde recreates each subscription with the same products, price, schedule and next charge date. On Recharge's Shopify Checkout, subscribers keep their saved card.",
      },
      {
        q: "Can I run both apps while I test Bonde?",
        a: "Yes, as long as only one of them is billing. Bonde can read your subscribers any time without changing anything in Recharge. Stop Recharge billing before you start the migration, or subscribers get charged twice.",
      },
    ],
  },
  {
    slug: "skio",
    name: "Skio",
    source: "https://apps.shopify.com/skio",
    tagline: "Skio starts at $599 a month plus 1.25% + 20¢ per transaction. Bonde starts at $15 a month with no transaction fees.",
    plans: [
      {
        name: "Scale",
        price: "$599 / month",
        fees: "1.25% + 20¢ per transaction",
        note: "Or $5,988 a year. The listing is named \"Skio, a Recharge Company\".",
      },
    ],
    monthlyCost: (subs, aov) => ({ plan: "Scale", cost: round(599 + subs * aov * 0.0125 + subs * 0.2) }),
    migration: [
      "Generate an API key in Skio (API & Integrations → API) and paste it into Bonde.",
      "Bonde reads your active and paused subscriptions: products, schedule, next charge date, shipping address and shipping price.",
      "Skio stores cards in Shopify, so a subscriber with a valid saved card keeps it. Anyone without one can be sent an email asking for a card.",
      "Skio's API reports prices before your subscribe-and-save discount. Enter your discount when you connect, then check prices on the review screen.",
      "Cancel or pause billing in Skio, or uninstall it, before Bonde's first renewal date.",
    ],
    honest: [
      "Skio is built for high-volume brands and comes with a dedicated success manager, automated lifecycle journeys and a long list of integrations. Bonde's Pro and Growth plans are self-serve; a named contact and a migration run by our team come with Scale.",
    ],
    faqs: [
      {
        q: "Skio is part of Recharge now. Does that change anything?",
        a: "Skio still has its own app and pricing: $599 a month (or $5,988 a year) plus 1.25% + 20¢ per transaction on its Shopify App Store listing as of 17 December 2026.",
      },
      {
        q: "Will subscribers have to re-enter their card?",
        a: "No, as long as their card is still valid. Skio saves cards in Shopify, and Bonde attaches each subscriber's existing card to their new subscription.",
      },
    ],
  },
  {
    slug: "appstle",
    name: "Appstle",
    source: "https://apps.shopify.com/subscriptions-by-appstle",
    tagline: "Appstle has no transaction fees and prices by subscription revenue. Bonde has none either and prices by active subscriptions, from $15 a month.",
    plans: [
      { name: "Free", price: "$0", fees: "None", note: "Up to $500 a month in subscription revenue" },
      { name: "Starter", price: "$10 / month", fees: "None", note: "Up to $5,000 a month" },
      { name: "Business", price: "$30 / month", fees: "None", note: "Up to $15,000 a month" },
      { name: "Business Premium", price: "$100 / month", fees: "None", note: "Up to $100,000 a month" },
      { name: "Enterprise", price: "By request", fees: "By request", note: "Above $100,000 a month. The listing says to contact Appstle for enterprise pricing, APIs and webhooks" },
    ],
    monthlyCost: (subs, aov) => {
      const gmv = subs * aov;
      if (gmv <= 500) return { plan: "Free", cost: 0 };
      if (gmv <= 5000) return { plan: "Starter", cost: 10 };
      if (gmv <= 15000) return { plan: "Business", cost: 30 };
      if (gmv <= 100000) return { plan: "Business Premium", cost: 100 };
      return null;
    },
    migration: [
      "Create an API key in Appstle (Settings → API Key Management) and paste it into Bonde. Appstle gives API access on request, so ask their support if you don't see the option.",
      "Bonde reads your active and paused subscriptions: products, prices, schedule, next charge date, shipping address and shipping price.",
      "Appstle stores cards in Shopify, so a subscriber with a valid saved card keeps it. Anyone without one can be sent an email asking for a card.",
      "Cancel or pause billing in Appstle, or uninstall it, before Bonde's first renewal date.",
    ],
    honest: [
      "If your subscription revenue is under $5,000 a month, Appstle's Free and $10 plans cost less than Bonde.",
      "Above $5,000 a month it depends on your order value. Appstle prices by revenue and Bonde by the number of active subscriptions, so a store with small, frequent orders can pay less on Appstle. Run your own numbers in the calculator.",
      "Bonde's paid plans include loyalty, referrals, bundles and upsells.",
    ],
    faqs: [
      {
        q: "Appstle has no transaction fees either. Why switch?",
        a: "The two price differently. Appstle goes by subscription revenue: $30 a month above $5,000, $100 above $15,000, and custom pricing above $100,000. Bonde goes by active subscriptions: $15 a month includes 500, $99 includes 2,500 and $399 includes 10,000, with 5 cents for each extra one. Which costs less depends on your order value, so run your numbers in the calculator. Bonde's paid plans also include loyalty, referrals, bundles and upsells.",
      },
      {
        q: "Will subscribers have to re-enter their card?",
        a: "No, as long as their card is still valid. Appstle saves cards in Shopify, and Bonde attaches each subscriber's existing card to their new subscription.",
      },
    ],
  },
];

export function getCompetitor(slug: string): Competitor | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}

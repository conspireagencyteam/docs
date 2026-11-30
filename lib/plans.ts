/**
 * Bonde's plans, in one place for the whole site (pricing section, compare
 * pages and calculator, articles, llms.txt). Keep in step with the plans on
 * the Shopify App Store listing and with `utils/billing/plans.ts` in the app.
 *
 * The ladder (2026-11-29): every paid plan has every feature. Plans differ by
 * how many active subscriptions the monthly price includes and by the service
 * that comes with them. Past the allowance each extra active subscription is
 * 5 cents a month. No plan takes a percentage of sales, and nothing is paused
 * or hidden when a store grows past its allowance.
 */

export interface BondePlan {
  key: "free" | "pro" | "growth" | "scale" | "enterprise";
  name: string;
  /** USD per 30 days; null when the price is quoted. */
  price: number | null;
  /** Active subscriptions included; null when the plan sells no subscriptions (Free) or has no limit (Enterprise). */
  included: number | null;
  /** One line under the price. */
  summary: string;
  /** What the plan includes, most important first. */
  features: string[];
}

/** USD cents for each active subscription past a plan's allowance, per month. */
export const OVERAGE_CENTS = 5;

export const TRIAL_DAYS = 14;

export const PLANS: BondePlan[] = [
  {
    key: "free",
    name: "Free",
    price: 0,
    included: null,
    summary: "Bundles, upsells, gifts and order tracking pages.",
    features: [
      "Unlimited bundles: fixed packs, mix-and-match, build-a-box",
      "Upsells on product pages, in the cart, at checkout and post-purchase",
      "Free gift with purchase, by cart value or products",
      "Branded order tracking pages with shop-again offers",
      "No order limits and no percentage of your sales",
    ],
  },
  {
    key: "pro",
    name: "Pro",
    price: 15,
    included: 500,
    summary: "Subscriptions, loyalty and referrals for a growing store.",
    features: [
      "Everything in Free",
      "500 active subscriptions included",
      "Subscriptions with a customer portal, journeys and intro pricing, cancel-save offers, dunning and bulk tools",
      "Loyalty and referrals paid in Shopify store credit",
      "Delivery-update emails, Klaviyo sync and merchandising rules",
      "Import your subscribers from Recharge, Skio or Appstle yourself",
    ],
  },
  {
    key: "growth",
    name: "Growth",
    price: 99,
    included: 2500,
    summary: "For an established subscription program.",
    features: [
      "Everything in Pro",
      "2,500 active subscriptions included",
      "Priority support",
      "We review your import before it goes live",
    ],
  },
  {
    key: "scale",
    name: "Scale",
    price: 399,
    included: 10000,
    summary: "For brands that want our team on the migration.",
    features: [
      "Everything in Growth",
      "10,000 active subscriptions included",
      "Our team runs your migration",
      "A shared Slack channel and a named contact",
    ],
  },
  {
    key: "enterprise",
    name: "Enterprise",
    price: null,
    included: null,
    summary: "For the largest subscription programs.",
    features: [
      "Everything in Scale",
      "No limit on active subscriptions",
      "A plan and an agreement written for your store",
    ],
  },
];

/** The plans a store can pick by itself and that are priced by size. */
export const METERED_PLANS = PLANS.filter(
  (p): p is BondePlan & { price: number; included: number } => p.price !== null && p.price > 0 && p.included !== null,
);

export function plan(key: BondePlan["key"]): BondePlan {
  return PLANS.find((p) => p.key === key)!;
}

/** What one month costs on a plan at this many active subscriptions, in USD. */
export function monthlyCost(p: { price: number; included: number }, subscriptions: number): number {
  const over = Math.max(0, Math.floor(subscriptions) - p.included);
  return p.price + (over * OVERAGE_CENTS) / 100;
}

/**
 * The plan that costs least at this size, and what it costs. A tie goes to the
 * larger plan: the same money buys more service.
 */
export function cheapestPlan(subscriptions: number): { plan: BondePlan; cost: number } {
  let best: { plan: BondePlan; cost: number } | null = null;
  for (const p of METERED_PLANS) {
    const cost = monthlyCost(p, subscriptions);
    if (!best || cost <= best.cost) best = { plan: p, cost };
  }
  return best!;
}

const count = (n: number) => n.toLocaleString("en-US");

/** "$15 a month with 500 active subscriptions included" */
export function planLine(key: "pro" | "growth" | "scale"): string {
  const p = plan(key);
  return `$${p.price} a month with ${count(p.included!)} active subscriptions included`;
}

/** The sentence that states the overage, used wherever a price is quoted in full. */
export const OVERAGE_SENTENCE = `Past a plan's allowance, each extra active subscription is ${OVERAGE_CENTS} cents a month.`;

/** The short ladder, for meta descriptions and one-line summaries. */
export const LADDER_SUMMARY = `Paid plans start at $${plan("pro").price} a month with ${count(plan("pro").included!)} active subscriptions included.`;

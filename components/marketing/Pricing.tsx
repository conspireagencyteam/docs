import { site } from "@/lib/site";
import { OVERAGE_CENTS, PLANS, TRIAL_DAYS, type BondePlan } from "@/lib/plans";

const count = (n: number) => n.toLocaleString("en-US");

function Check() {
  return (
    <span className="bonde-bplan__check" aria-hidden="true">
      <svg viewBox="0 0 18 18" xmlns="http://www.w3.org/2000/svg">
        <circle cx="9" cy="9" r="9" fill="currentColor" opacity="0.12" />
        <path d="M5 9.5l2.5 2.5L13 6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </span>
  );
}

function Arrow() {
  return (
    <span className="bonde-cta__arrow" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M6 6V8H14.59L5 17.59L6.41 19L16 9.41V18H18V6H6Z" fill="currentColor" />
      </svg>
    </span>
  );
}

const BADGE: Record<BondePlan["key"], string> = {
  free: "Free forever",
  pro: `${TRIAL_DAYS}-day free trial`,
  growth: `${TRIAL_DAYS}-day free trial`,
  scale: `${TRIAL_DAYS}-day free trial`,
  enterprise: "By agreement",
};

const CTA: Record<BondePlan["key"], string> = {
  free: "INSTALL FREE",
  pro: "START PRO TRIAL",
  growth: "START GROWTH TRIAL",
  scale: "START SCALE TRIAL",
  enterprise: "TALK TO US",
};

function PlanCard({ p }: { p: BondePlan }) {
  const featured = p.key === "growth";
  return (
    <article className={`bonde-bplan${featured ? " is-featured" : ""}`}>
      <span className="bonde-bplan__badge">{BADGE[p.key]}</span>
      <h3 className="bonde-bplan__name">{p.name}</h3>
      <div className="bonde-bplan__price">
        <span className="bonde-bplan__amount">{`$${p.price}`}</span>
        <span className="bonde-bplan__suffix">/ month</span>
      </div>
      <p className="bonde-bplan__summary">{p.summary}</p>
      <hr className="bonde-bplan__rule" aria-hidden="true" />
      <ul className="bonde-bplan__list">
        {p.features.map((i) => (
          <li key={i}>
            <Check />
            {i}
          </li>
        ))}
      </ul>
      <a
        href={site.appStoreUrl}
        className={`bonde-btn bonde-bplan__cta ${featured ? "bonde-btn--primary" : "bonde-btn--ghost"}`}
        target="_blank"
        rel="noopener"
      >
        {CTA[p.key]}
        <Arrow />
      </a>
    </article>
  );
}

/**
 * The pricing section used on the home page and every feature page: the four
 * plans a store picks by itself, then Enterprise as a line of its own. Plan
 * facts come from lib/plans.ts.
 */
export default function Pricing({ lead }: { lead?: string }) {
  const cards = PLANS.filter((p) => p.key !== "enterprise");
  const enterprise = PLANS.find((p) => p.key === "enterprise")!;
  return (
    <div className="bonde-section-wrapper" id="pricing">
      <section className="bonde-section color-scheme-1 bonde-bpricing">
        <div className="bonde-inner">
          <div className="bonde-bpricing__head">
            <span className="bonde-eyebrow bonde-bpricing__eyebrow">
              <span className="bonde-eyebrow__slash">//</span>PRICING
            </span>
            <h2 className="bonde-h2 bonde-bpricing__title">Free to start. Priced by size, never by sales.</h2>
            <p className="bonde-body bonde-bpricing__body">
              {lead ??
                "Every paid plan has every feature. You pick a plan by how many active subscriptions you have and how much of the work you want us to do. Bonde never takes a percentage of your orders."}
            </p>
          </div>
          <div className="bonde-bpricing__grid bonde-bpricing__grid--four">
            {cards.map((p) => (
              <PlanCard key={p.key} p={p} />
            ))}
          </div>
          <div className="bonde-bpricing__enterprise">
            <div>
              <h3 className="bonde-bplan__name">{enterprise.name}</h3>
              <p className="bonde-bplan__summary">
                {`More than ${count(10000)} active subscriptions, or a migration with special requirements? ${enterprise.features.slice(1).join(". ")}.`}
              </p>
            </div>
            <a href="/contact" className="bonde-btn bonde-bplan__cta bonde-btn--ghost">
              {CTA.enterprise}
              <Arrow />
            </a>
          </div>
          <p className="bonde-bpricing__note">
            {`Past your plan's allowance, each extra active subscription is ${OVERAGE_CENTS} cents a month, and nothing is paused when you grow past it. Billed through Shopify every 30 days in USD. Free for partners and developers on development stores. Cancel anytime from your Shopify admin.`}
          </p>
        </div>
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { BONDE_PLANS, COMPETITORS, PRICES_CHECKED_LABEL } from "@/lib/compare";
import { cheapestPlan } from "@/lib/plans";
import { site } from "@/lib/site";
import CompareCalculator from "@/components/marketing/CompareCalculator";
import { Arrow, Eyebrow, FinalCta, Section } from "@/components/marketing/CompareBlocks";

export const metadata: Metadata = {
  title: "Shopify subscription app pricing compared (2026): monthly price and transaction fees",
  description: `What Recharge, Skio, Appstle and Bonde charge for Shopify subscriptions in 2026: each app's monthly price, its transaction fees and the total at 100, 500 and 2,500 subscribers, from their App Store listings.`,
  alternates: { canonical: "/compare" },
};

/** Store sizes in the cost table, all renewing monthly at the same order value. */
const SIZES = [100, 500, 2500];
const ORDER_VALUE = 40;

const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** getbonde.com/compare: every plan and its fees, the cost at three sizes, a calculator and links to each page. */
export default function CompareIndex() {
  return (
    <>
      <Section>
        <div className="bx-compare__head">
          <Eyebrow>COMPARE</Eyebrow>
          <h1 className="bonde-h1">Shopify subscription app pricing, compared.</h1>
          <p className="bonde-body bx-compare__lead">
            {`Recharge and Skio charge a monthly price plus a percentage of every renewal. Appstle and Bonde charge a monthly price and no transaction fees: Appstle's goes up with your subscription revenue, and Bonde's with your number of active subscriptions, starting at $${site.proPrice} a month. Bonde is our app, so every price here comes from the apps' own Shopify App Store listings, read on ${PRICES_CHECKED_LABEL}.`}
          </p>
        </div>
      </Section>

      <Section tight>
        <h2 className="bonde-h2">What each app costs a month in 2026</h2>
        <div className="bx-table__wrap">
          <table className="bx-table">
            <thead>
              <tr>
                <th scope="col">App</th>
                {SIZES.map((s) => (
                  <th scope="col" key={s}>{`${s.toLocaleString("en-US")} subscribers`}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.map((c) => (
                <tr key={c.slug}>
                  <th scope="row">{c.name}</th>
                  {SIZES.map((s) => {
                    const r = c.monthlyCost(s, ORDER_VALUE);
                    return <td key={s}>{r ? `${usd(r.cost)} (${r.plan})` : "Custom quote"}</td>;
                  })}
                </tr>
              ))}
              <tr className="bx-table__bonde">
                <th scope="row">Bonde</th>
                {SIZES.map((s) => {
                  const b = cheapestPlan(s);
                  return <td key={s}>{`${usd(b.cost)} (${b.plan.name})`}</td>;
                })}
              </tr>
            </tbody>
          </table>
        </div>
        <p className="bx-calc__note">
          {`One $${ORDER_VALUE} renewal per subscriber per month, on each app's cheapest plan for that size, transaction fees included. Excludes taxes, SMS and add-ons. Appstle costs less than Bonde while your subscription revenue is under $5,000 a month, and can cost less above that when orders are small and frequent.`}
        </p>
      </Section>

      <Section tight>
        <h2 className="bonde-h2">Plans and transaction fees</h2>
        <div className="bx-table__wrap">
          <table className="bx-table">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col">Monthly price</th>
                <th scope="col">Transaction fees</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.flatMap((c) =>
                c.plans.map((p) => (
                  <tr key={`${c.slug}-${p.name}`}>
                    <th scope="row">{`${c.name} ${p.name}`}</th>
                    <td>{p.price}</td>
                    <td>{p.fees}</td>
                    <td>{p.note ?? ""}</td>
                  </tr>
                )),
              )}
              {BONDE_PLANS.map((p) => (
                <tr className="bx-table__bonde" key={p.name}>
                  <th scope="row">{p.name}</th>
                  <td>{p.price}</td>
                  <td>{p.fees}</td>
                  <td>{p.note ?? ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="bx-calc__note">
          {"Copied from the Shopify App Store listings of "}
          {COMPETITORS.map((c, i) => (
            <span key={c.slug}>
              <a href={c.source} target="_blank" rel="noopener nofollow">
                {c.name}
              </a>
              {i < COMPETITORS.length - 2 ? ", " : i === COMPETITORS.length - 2 ? " and " : ""}
            </span>
          ))}
          {` on ${PRICES_CHECKED_LABEL}. Check the listing for current pricing. For more apps that take no cut of your orders, read the `}
          <Link href="/articles/shopify-subscription-apps-no-transaction-fees">
            Shopify subscription apps with no transaction fees
          </Link>
          .
        </p>
      </Section>

      <Section tight>
        <h2 className="bonde-h2">What you&apos;d pay at your size</h2>
        <CompareCalculator />
      </Section>

      <Section tight>
        <h2 className="bonde-h2">Compare in detail</h2>
        <div className="bx-compare__cards">
          {COMPETITORS.map((c) => (
            <Link key={c.slug} href={`/compare/${c.slug}`} className="bx-compare__card">
              <strong>{`Bonde vs ${c.name}`}</strong>
              <span>{c.tagline}</span>
              <span className="bonde-cta">
                SEE THE COMPARISON
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <FinalCta
        title="Priced by size, never by sales."
        text={`Bonde starts at $${site.proPrice} a month with 500 active subscriptions included, no transaction fees and a 14-day free trial. Bring your subscribers over from Recharge, Skio or Appstle.`}
      />
    </>
  );
}

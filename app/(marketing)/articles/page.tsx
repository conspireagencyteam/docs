import type { Metadata } from "next";
import Link from "next/link";
import { articleDateLabel, articlesNewestFirst } from "@/lib/articles";
import { site } from "@/lib/site";
import { Arrow, Eyebrow, FinalCta, Section } from "@/components/marketing/CompareBlocks";

export function generateMetadata(): Metadata {
  const empty = articlesNewestFirst().length === 0;
  return {
    title: "Shopify subscription and bundle app articles",
    description:
      "Comparisons and plain answers about Shopify subscription, bundle and upsell apps, from the team that makes Bonde. Every detail about another app is read from its own listing on the date shown.",
    alternates: { canonical: "/articles" },
    // Kept out of search until there is something to read.
    ...(empty ? { robots: { index: false, follow: true } } : {}),
  };
}

/** getbonde.com/articles: every article, newest first. */
export default function ArticlesIndex() {
  const list = articlesNewestFirst();
  return (
    <>
      <Section>
        <div className="bx-compare__head">
          <Eyebrow>ARTICLES</Eyebrow>
          <h1 className="bonde-h1">Subscription and bundle apps, compared plainly.</h1>
          <p className="bonde-body bx-compare__lead">
            Written by the team that makes Bonde, so read us as one side of the comparison. Every detail about another
            app comes from its own listing or pricing page, on the date shown, with a link.
          </p>
        </div>
      </Section>

      <Section tight>
        {list.length === 0 ? (
          <p className="bonde-body">
            The first articles are on their way. Until then, see{" "}
            <Link href="/compare">what subscription apps cost at your size</Link>.
          </p>
        ) : (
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
        )}
      </Section>

      <FinalCta
        title="Priced by size, never by sales."
        text={`Best-in-class subscriptions without the transaction fees, with cross-sells, bundles and loyalty rewards in the same app. Plans start at $${site.proPrice} a month, with a 14-day free trial.`}
      />
    </>
  );
}

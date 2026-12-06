import Link from "next/link";
import { articleDateLabel, articles, articlesNewestFirst } from "@/lib/articles";
import { Arrow, Eyebrow, Section } from "@/components/marketing/CompareBlocks";

type Article = NonNullable<ReturnType<typeof articles.getPage>>;

/**
 * The "How the Shopify apps compare" cards: the articles given by slug (a slug
 * with no article is skipped), or every article newest first when no slugs are
 * given. Renders nothing when there is no article to show.
 */
export default function RelatedArticles({ slugs, limit }: { slugs?: string[]; limit?: number }) {
  const all: Article[] = slugs
    ? slugs.map((s) => articles.getPage([s])).filter((a): a is Article => Boolean(a))
    : articlesNewestFirst();
  const list = typeof limit === "number" ? all.slice(0, limit) : all;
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

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { mdxComponents } from "@/components/mdx";
import { articleDateLabel, articles, articlesNewestFirst } from "@/lib/articles";
import { COMPETITORS } from "@/lib/compare";
import RelatedArticles from "@/components/marketing/RelatedArticles";
import { site } from "@/lib/site";
import { Eyebrow, FinalCta, Section } from "@/components/marketing/CompareBlocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.getPages().map((a) => ({ slug: a.slugs[0] }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await props.params;
  const a = articles.getPage([slug]);
  if (!a) notFound();
  return {
    title: a.data.title,
    description: a.data.description,
    alternates: { canonical: a.url, types: { "text/markdown": `${a.url}.md` } },
  };
}

/** getbonde.com/articles/<slug>. */
export default async function ArticlePage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const a = articles.getPage([slug]);
  if (!a) notFound();
  const MDX = a.data.body;
  const checked = a.data.checked
    ? ` · Other apps' details read from their own pages on ${articleDateLabel(a.data.checked)}`
    : "";
  return (
    <>
      <Section>
        <div className="bx-compare__head">
          <Eyebrow>ARTICLE</Eyebrow>
          <h1 className="bonde-h1">{a.data.title}</h1>
          {a.data.description ? <p className="bonde-body bx-compare__lead">{a.data.description}</p> : null}
          <p className="bonde-body">{`Published ${articleDateLabel(a.data.date)}${checked} · By the team that makes Bonde`}</p>
        </div>
      </Section>
      <Section tight>
        <article className="prose bonde-article">
          <MDX components={{ ...defaultMdxComponents, ...mdxComponents }} />
        </article>
      </Section>
      <RelatedArticles
        heading="More Shopify app comparisons"
        slugs={articlesNewestFirst()
          .filter((o) => o.url !== a.url)
          .map((o) => o.slugs[0])}
        intro={
          <>
            {"Moving subscribers from another app? See Bonde side by side with "}
            {COMPETITORS.map((c, i, list) => (
              <span key={c.slug}>
                <Link href={`/compare/${c.slug}`}>{c.name}</Link>
                {i < list.length - 2 ? ", " : i === list.length - 2 ? " and " : ""}
              </span>
            ))}
            {", or "}
            <Link href="/compare">what each subscription app costs at your size</Link>.
          </>
        }
      />
      <FinalCta
        title="Priced by size, never by sales."
        text={`Best-in-class subscriptions without the transaction fees, with cross-sells, bundles and loyalty rewards in the same app. Plans start at $${site.proPrice} a month, with a 14-day free trial.`}
      />
    </>
  );
}

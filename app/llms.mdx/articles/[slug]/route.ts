import { notFound } from "next/navigation";
import { articles, getArticleMarkdown } from "@/lib/articles";
import { MARKDOWN_HEADERS } from "@/lib/llm";

/** Markdown version of each article, reached through /articles/<slug>.md (next.config.mjs). */
export const dynamic = "force-static";
export const dynamicParams = false;

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.getPage([slug]);
  if (!a) notFound();
  return new Response(await getArticleMarkdown(a), { headers: MARKDOWN_HEADERS });
}

export function generateStaticParams() {
  return articles.getPages().map((a) => ({ slug: a.slugs[0] }));
}

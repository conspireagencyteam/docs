import { articles as collection } from "@/.source/server";
import { loader } from "fumadocs-core/source";
import { site } from "@/lib/site";

/** Articles at getbonde.com/articles/<slug> (content/articles, see source.config.ts). */
export const articles = loader({
  baseUrl: "/articles",
  source: collection.toFumadocsSource(),
});

export type Article = ReturnType<typeof articles.getPages>[number];

export function articlesNewestFirst(): Article[] {
  return [...articles.getPages()].sort((a, b) => b.data.date.localeCompare(a.data.date));
}

/** "28 November 2026" from "2026-11-28". */
export function articleDateLabel(iso: string): string {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** The Markdown version of an article, served at /articles/<slug>.md. */
export async function getArticleMarkdown(a: Article): Promise<string> {
  const body = await a.data.getText("processed");
  const absolute = body.replace(/\]\(\/(?!\/)/g, `](${site.url}/`);
  const parts = [`# ${a.data.title}`];
  if (a.data.description) parts.push(`> ${a.data.description}`);
  parts.push(`Source: ${site.url}${a.url}`);
  parts.push(`Published ${a.data.date} by the team that makes ${site.name}.`);
  parts.push(absolute.trim());
  return `${parts.join("\n\n")}\n`;
}

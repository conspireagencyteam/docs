import type { Metadata } from "next";
import { site } from "@/lib/site";
import { LivePage } from "@/components/marketing/LiveSection";
import Pricing from "@/components/marketing/Pricing";
import RelatedArticles from "@/components/marketing/RelatedArticles";

export const metadata: Metadata = {
  title: { absolute: site.homeTitle },
  description: site.description,
  alternates: { canonical: "/" },
};

/**
 * getbonde.com home: the live theme's hero, stats, features, testimonials,
 * getting-started steps and CTA band (content/site/home), with the Free/Pro
 * pricing block and the comparison articles (newest first) inserted before the
 * testimonials. The home page is the page search crawlers already read, so the
 * articles are linked from it as well as from the footer and the feature pages.
 */
export default function HomePage() {
  return (
    <LivePage
      page="home"
      before={{
        testimonials: (
          <>
            <Pricing />
            <RelatedArticles limit={6} />
          </>
        ),
      }}
    />
  );
}

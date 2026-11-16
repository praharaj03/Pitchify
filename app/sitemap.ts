import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import { indexingEnabled, sitemapUrls } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!indexingEnabled) return [];
  // Public records only. View counters update _updatedAt, so it is not used as a content lastmod.
  const data = await client.withConfig({ useCdn: false, perspective: "published" }).fetch<{
    startups: { _id: string }[];
    authors: { _id: string }[];
  }>(`{
    "startups": *[_type == "startup" && defined(slug.current) && defined(title) && !(_id match "demo-*")] {_id},
    "authors": *[_type == "author" && defined(name) && !(_id match "demo-*") && _id in *[_type == "startup" && defined(slug.current) && defined(title) && !(_id match "demo-*")].author._ref] {_id}
  }`);
  return sitemapUrls(data).map((url) => ({ url }));
}

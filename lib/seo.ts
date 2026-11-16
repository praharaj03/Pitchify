import type { Metadata } from "next";

type Environment = Record<string, string | undefined>;

export function resolveSiteUrl(env: Environment): URL {
  const configured = env.SITE_URL || env.AUTH_URL || (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
  const url = new URL(configured);
  if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) throw new Error("SITE_URL must be an HTTP(S) origin without credentials.");
  return new URL(url.origin);
}

export function canIndexSite(url: URL, env: Environment): boolean {
  const local = url.hostname === "localhost" || url.hostname.endsWith(".localhost") || url.hostname.endsWith(".local") || url.hostname.startsWith("127.") || url.hostname === "[::1]";
  return !local && url.protocol === "https:" && env.NODE_ENV === "production" && env.VERCEL_ENV !== "preview" && env.VERCEL_ENV !== "development";
}

export const siteUrl = resolveSiteUrl(process.env);
export const indexingEnabled = canIndexSite(siteUrl, process.env);
export const siteName = "Pitchify";
export const siteTitle = "Pitchify — Discover Startup Ideas & Founders";
export const siteDescription = "Discover startup ideas, read founder pitches, and share what you're building. Pitchify connects curious makers with ambitious founders.";

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).href;
}

export function socialImage(image?: string | null): string {
  if (image) {
    try {
      const url = new URL(image, siteUrl);
      if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password && !url.pathname.toLowerCase().endsWith(".svg")) return url.href;
    } catch { /* Use the branded image for invalid or unsupported image URLs. */ }
  }
  return absoluteUrl("/opengraph-image");
}

export function pageMetadata({ title, description, path, image, noIndex = false, type = "website" }: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
  noIndex?: boolean;
  type?: "website" | "profile";
}): Metadata {
  const url = absoluteUrl(path);
  const shareTitle = title === siteTitle ? title : `${title} | ${siteName}`;
  return {
    title: title === siteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: { index: indexingEnabled && !noIndex, follow: true },
    openGraph: { title: shareTitle, description, url, siteName, locale: "en_US", type, images: [{ url: socialImage(image), alt: title }] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [socialImage(image)] },
  };
}

export function normalizeSearchQuery(value?: string | string[]): string {
  return (Array.isArray(value) ? value[0] : value)?.trim().slice(0, 100) || "";
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return { "@type": "BreadcrumbList", itemListElement: items.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path) })) };
}

export function sitemapUrls(data: { startups: { _id: string }[]; authors: { _id: string }[] }): string[] {
  return [...new Set([absoluteUrl("/"), ...data.startups.filter(({ _id }) => !_id.startsWith("demo-")).map(({ _id }) => absoluteUrl(`/startup/${encodeURIComponent(_id)}`)), ...data.authors.filter(({ _id }) => !_id.startsWith("demo-")).map(({ _id }) => absoluteUrl(`/user/${encodeURIComponent(_id)}`))])];
}

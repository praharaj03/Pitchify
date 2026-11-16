import { test } from "node:test";
import assert from "node:assert/strict";
import { absoluteUrl, breadcrumbs, canIndexSite, normalizeSearchQuery, pageMetadata, resolveSiteUrl, serializeJsonLd, sitemapUrls, socialImage } from "../lib/seo";

test("SEO origin uses explicit configuration and never trusts request headers", () => {
  assert.equal(resolveSiteUrl({ SITE_URL: "https://pitchify.example/path?utm_source=test", AUTH_URL: "https://other.example" }).href, "https://pitchify.example/");
  assert.equal(resolveSiteUrl({ AUTH_URL: "https://pitchify.example/api/auth" }).origin, "https://pitchify.example");
  assert.equal(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "pitchify-project.vercel.app" }).origin, "https://pitchify-project.vercel.app");
  assert.equal(resolveSiteUrl({}).origin, "http://localhost:3000");
  assert.throws(() => resolveSiteUrl({ SITE_URL: "javascript:alert(1)" }));
  assert.throws(() => resolveSiteUrl({ SITE_URL: "https://user:secret@pitchify.example" }));
});

test("only public HTTPS production sites can be indexed", () => {
  const url = new URL("https://pitchify.example");
  assert.equal(canIndexSite(url, { NODE_ENV: "production" }), true);
  assert.equal(canIndexSite(url, { NODE_ENV: "production", VERCEL_ENV: "preview" }), false);
  assert.equal(canIndexSite(url, { NODE_ENV: "development" }), false);
  for (const origin of ["http://pitchify.example", "https://localhost", "https://test.localhost", "http://127.0.0.1", "https://[::1]"]) assert.equal(canIndexSite(new URL(origin), { NODE_ENV: "production" }), false);
});

test("page metadata has a canonical and matching Open Graph and Twitter descriptions", () => {
  const metadata = pageMetadata({ title: "A founder pitch", description: "A useful startup idea.", path: "/startup/pitch-123", noIndex: true });
  assert.equal(metadata.alternates?.canonical, absoluteUrl("/startup/pitch-123"));
  assert.equal(metadata.openGraph?.description, metadata.description);
  assert.equal(metadata.twitter?.description, metadata.description);
  assert.equal((metadata.robots as { index: boolean }).index, false);
});

test("social previews fall back to a PNG for SVG, invalid, and credentialed images", () => {
  for (const image of ["/demo/orbit.svg", "https://example.com/image.SVG?size=1", "javascript:alert(1)", "https://user:secret@example.com/image.png"]) assert.equal(socialImage(image), absoluteUrl("/opengraph-image"));
  assert.equal(socialImage("https://example.com/image.jpg"), "https://example.com/image.jpg");
});

test("JSON-LD escapes script termination and preserves user-authored content", () => {
  const payload = { name: "</script><script>alert(1)</script>", bio: "Text\u2028and\u2029more" };
  const serialized = serializeJsonLd(payload);
  assert.equal(serialized.includes("<"), false);
  assert.deepEqual(JSON.parse(serialized), payload);
});

test("sitemap URLs deduplicate records and exclude fictional pitches and profiles", () => {
  assert.deepEqual(sitemapUrls({ startups: [{ _id: "pitch-1" }, { _id: "pitch-1" }, { _id: "demo-orbit" }], authors: [{ _id: "founder-1" }, { _id: "demo-author-maya" }] }), [absoluteUrl("/"), absoluteUrl("/startup/pitch-1"), absoluteUrl("/user/founder-1")]);
  const trail = breadcrumbs([{ name: "Pitchify", path: "/" }, { name: "Pitch", path: "/startup/pitch-1" }]);
  assert.equal(trail.itemListElement[1].position, 2);
  assert.equal(trail.itemListElement[1].item, absoluteUrl("/startup/pitch-1"));
});

test("search metadata normalizes duplicate parameters and limits user input", () => {
  assert.equal(normalizeSearchQuery([" Climate ", "Health"]), "Climate");
  assert.equal(normalizeSearchQuery("x".repeat(150)).length, 100);
  assert.equal(normalizeSearchQuery(), "");
});

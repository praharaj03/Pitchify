import "server-only";
import { client } from "@/sanity/lib/client";
import { AUTHOR_BY_ID_QUERY, PLAYLIST_BY_SLUG_QUERY, STARTUPS_BY_AUTHOR_QUERY, STARTUP_BY_ID_QUERY, STARTUPS_QUERY } from "@/sanity/lib/queries";
import { demoStartups, filterDemoStartups, getDemoAuthor, getDemoStartup } from "./demo";
import type { AuthorProfile, StartupDetails, StartupSummary } from "./startup-types";
import { cache } from "react";

const demosEnabled = process.env.ENABLE_DEMO_CONTENT !== "false";

export async function getStartups(search = ""): Promise<{ posts: StartupSummary[]; demo: boolean }> {
  const term = search.trim().slice(0, 100);
  const [posts, count] = await Promise.all([
    client.fetch(STARTUPS_QUERY, { search: term ? `*${term}*` : null }),
    client.fetch<number>('count(*[_type == "startup" && defined(slug.current)])'),
  ]);
  if (count === 0 && demosEnabled) return { posts: filterDemoStartups(term), demo: true };
  return { posts, demo: false };
}

export const getStartup = cache(async (id: string): Promise<StartupDetails | null> => {
  const demo = demosEnabled ? getDemoStartup(id) : undefined;
  return demo ?? client.fetch(STARTUP_BY_ID_QUERY, { id });
});

export const getAuthor = cache(async (id: string): Promise<AuthorProfile | null> => {
  const demo = demosEnabled ? getDemoAuthor(id) : undefined;
  return demo ?? client.fetch(AUTHOR_BY_ID_QUERY, { id });
});

export async function getAuthorStartups(id: string): Promise<StartupSummary[]> {
  if (demosEnabled && getDemoAuthor(id)) return demoStartups.filter((post) => post.author?._id === id);
  return client.fetch(STARTUPS_BY_AUTHOR_QUERY, { id });
}

export async function getEditorPicks(id: string): Promise<StartupSummary[]> {
  if (demosEnabled && getDemoStartup(id)) return demoStartups.filter((post) => post._id !== id).slice(0, 2);
  const playlist = await client.fetch(PLAYLIST_BY_SLUG_QUERY, { slug: "editor-picks-new" });
  return (playlist?.select ?? []).filter((post): post is NonNullable<typeof post> => Boolean(post && post._id !== id));
}

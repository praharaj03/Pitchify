import SearchForm from "@/components/SearchForm";
import StartupCard from "@/components/StartupCard";
import { getStartups } from "@/lib/startups";
import Link from "next/link";
import { ArrowUpRight, Lightbulb, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, normalizeSearchQuery, pageMetadata, siteDescription, siteTitle } from "@/lib/seo";

const categories = ["All", "AI & ML", "Climate", "Health", "Fintech", "Productivity", "Education"];

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ query?: string | string[] }> }): Promise<Metadata> {
  const query = normalizeSearchQuery((await searchParams).query);
  return pageMetadata({
    title: query ? `Search startup pitches: ${query}` : siteTitle,
    description: query ? `Explore startup pitches matching ${query} on Pitchify.` : siteDescription,
    path: query ? `/?query=${encodeURIComponent(query)}` : "/",
    noIndex: Boolean(query),
  });
}

export default async function Home({ searchParams }: { searchParams: Promise<{ query?: string | string[] }> }) {
  const query = normalizeSearchQuery((await searchParams).query);
  const { posts, demo } = await getStartups(query);
  return <>
    {!query ? <JsonLd data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "WebSite", "@id": absoluteUrl("/#website"), name: "Pitchify", url: absoluteUrl("/"), description: siteDescription, inLanguage: "en" },
      { "@type": "CollectionPage", "@id": absoluteUrl("/#directory"), name: "Startup ideas and founder pitches", url: absoluteUrl("/"), isPartOf: { "@id": absoluteUrl("/#website") }, ...(!demo && posts.length ? { mainEntity: { "@type": "ItemList", itemListElement: posts.map((post, index) => ({ "@type": "ListItem", position: index + 1, name: post.title, url: absoluteUrl(`/startup/${encodeURIComponent(post._id)}`) })) } } : {}) },
    ] }} /> : null}
    <section className="pink_container relative overflow-hidden min-h-[490px]!">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[.14em] text-white"><Sparkles className="size-3.5" aria-hidden="true" />Big ideas start with a little courage</div>
      <h1 className="heading">Small beginnings.<br />Big possibilities.</h1>
      <p className="sub-heading max-w-xl! text-base! sm:text-lg!">A home for your next big idea. Share your startup, discover what others are building, and find your people.</p>
      <SearchForm query={query} />
      <p className="mt-5 text-xs font-medium text-white/90">Built for the curious. Open to the ambitious.</p>
    </section>
    <section id="discover" className="section_container scroll-mt-5">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="mb-2 text-xs font-bold uppercase tracking-[.16em] text-primary">The next big thing starts here</p><h2 className="text-30-bold">{query ? `Results for “${query}”` : "Fresh ideas. Fearless founders."}</h2><p className="mt-2 text-sm text-black-300">{query ? `${posts.length} ${posts.length === 1 ? "pitch" : "pitches"} to explore` : "Meet the projects turning what if into what's next."}</p></div>
        <Link href="/startup/create" className="flex items-center gap-2 text-sm font-bold">Share your idea <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
      </div>
      <div className="mb-7 flex flex-wrap gap-2" aria-label="Filter pitches by category">{categories.map((category) => <Link key={category} href={category === "All" ? "/#discover" : `/?query=${encodeURIComponent(category)}#discover`} aria-current={(category === "All" ? !query : query.toLowerCase() === category.toLowerCase()) ? "page" : undefined} className={`category-filter ${(category === "All" ? !query : query.toLowerCase() === category.toLowerCase()) ? "category-filter-active" : ""}`}>{category}</Link>)}</div>
      {demo ? <p className="mb-6 flex items-start gap-2 rounded-xl border border-primary/15 bg-primary-100/50 px-4 py-3 text-sm text-black-100"><Lightbulb className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />Explore six fictional sample pitches. Your real pitches will appear here as soon as you publish them.</p> : null}
      {posts.length ? <ul className="card_grid">{posts.map((post) => <StartupCard key={post._id} post={post} />)}</ul> : <div className="rounded-2xl border-2 border-dashed border-black/15 px-6 py-16 text-center"><Lightbulb className="mx-auto mb-4 size-10 text-primary" aria-hidden="true" /><h3 className="text-xl font-bold">No pitches found</h3><p className="my-3 text-sm text-black-300">{query ? "Try another keyword or explore all ideas." : "Every great directory starts with one idea. Make it yours."}</p><Link href={query ? "/#discover" : "/startup/create"} className="inline-flex items-center gap-2 font-semibold text-primary">{query ? "Explore all ideas" : "Share the first pitch"}<ArrowUpRight className="size-4" aria-hidden="true" /></Link></div>}
      <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl border-2 border-black bg-secondary p-7 shadow-100 sm:p-10"><div><h2 className="text-2xl font-extrabold">Your idea deserves to be seen.</h2><p className="mt-2 max-w-lg text-sm text-black-100">You don’t need a perfect product. Just a problem worth solving and the courage to start.</p></div><Link href="/startup/create" className="nav-cta bg-black! text-white!">Make your pitch <ArrowUpRight className="size-4" aria-hidden="true" /></Link></div>
    </section>
  </>;
}

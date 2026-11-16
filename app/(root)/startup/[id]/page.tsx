import { Suspense } from "react";
import { notFound } from "next/navigation";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import markdownit from "markdown-it";
import { Skeleton } from "@/components/ui/skeleton";
import View from "@/components/View";
import StartupCard from "@/components/StartupCard";
import { getEditorPicks, getStartup } from "@/lib/startups";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

const md = markdownit({ html: false, linkify: true });

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const post = await getStartup(id);
  return pageMetadata({ title: post?.title || "Pitch not found", description: post?.description || "Explore startup pitches on Pitchify.", path: `/startup/${encodeURIComponent(id)}`, image: post?.image, noIndex: !post || Boolean(post.demo) });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getStartup(id);
  if (!post) notFound();
  const editorPosts = await getEditorPicks(id);
  return <>
    {!post.demo ? <JsonLd data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "CreativeWork", "@id": absoluteUrl(`/startup/${encodeURIComponent(id)}#pitch`), name: post.title || "Startup pitch", description: post.description, url: absoluteUrl(`/startup/${encodeURIComponent(id)}`), mainEntityOfPage: absoluteUrl(`/startup/${encodeURIComponent(id)}`), dateCreated: post._createdAt, inLanguage: "en", ...(post.category ? { about: { "@type": "Thing", name: post.category } } : {}), ...(post.author?._id ? { author: { "@type": "Person", name: post.author.name || "Founder", url: absoluteUrl(`/user/${encodeURIComponent(post.author._id)}`) } } : {}) },
      breadcrumbs([{ name: "Pitchify", path: "/" }, { name: post.title || "Startup pitch", path: `/startup/${encodeURIComponent(id)}` }]),
    ] }} /> : null}
    <section className="pink_container min-h-[280px]!"><p className="tag">{post.demo ? "Demo pitch · Fictional concept" : formatDate(post._createdAt)}</p><h1 className="heading">{post.title}</h1><p className="sub-heading max-w-3xl! text-base!">{post.description}</p></section>
    <section className="section_container">
      <Link href="/#discover" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold"><ArrowLeft className="size-4" aria-hidden="true" />Back to ideas</Link>
      <div className="relative mx-auto aspect-16/10 max-w-4xl overflow-hidden rounded-2xl bg-primary-100"><Image src={post.image || "/demo/placeholder.svg"} alt={`${post.title || "Startup"} preview`} fill unoptimized sizes="(max-width: 896px) 100vw, 896px" className="object-cover" priority /></div>
      <div className="mx-auto mt-10 max-w-4xl space-y-7">
        <div className="flex flex-wrap items-center justify-between gap-5">{post.author?._id ? <Link href={`/user/${post.author._id}`} className="flex items-center gap-3"><Image src={post.author.image || "/demo/avatar-default.svg"} alt="" width={56} height={56} unoptimized className="size-14 rounded-full object-cover" /><div><p className="text-lg font-semibold">{post.author.name || "Founder"}</p><p className="text-sm text-black-300">@{post.author.username || "founder"}</p></div></Link> : <p className="text-black-300">Independent founder</p>}<Link href={`/?query=${encodeURIComponent(post.category || "")}`} className="category-tag">{post.category || "Startup"}</Link></div>
        <h2 className="text-30-bold">The pitch</h2>
        {post.pitch ? <article className="prose max-w-none wrap-break-word font-work-sans prose-a:text-primary" dangerouslySetInnerHTML={{ __html: md.render(post.pitch) }} /> : <p className="no-result">The founder hasn’t added pitch details yet.</p>}
      </div>
      {editorPosts.length ? <div className="mx-auto mt-14 max-w-4xl border-t border-black/10 pt-10"><h2 className="text-30-semibold">More ideas to explore</h2><ul className="card_grid-sm mt-7">{editorPosts.map((item) => <StartupCard key={item._id} post={item} />)}</ul></div> : null}
      {!post.demo ? <Suspense fallback={<Skeleton className="view_skeleton" />}><View id={id} /></Suspense> : null}
    </section>
  </>;
}

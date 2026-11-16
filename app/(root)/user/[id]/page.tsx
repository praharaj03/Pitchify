import { auth } from "@/auth";
import { getAuthor } from "@/lib/startups";
import { notFound } from "next/navigation";
import Image from "next/image";
import UserStartups from "@/components/UserStartups";
import { Suspense } from "react";
import { StartupCardSkeleton } from "@/components/StartupCard";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl, breadcrumbs, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const user = await getAuthor(id);
  return pageMetadata({ title: user ? `${user.name || "Founder"} — Startup Founder` : "Founder not found", description: user?.bio || `Explore startup pitches by ${user?.name || "independent founders"} on Pitchify.`, path: `/user/${encodeURIComponent(id)}`, type: "profile", noIndex: !user || id.startsWith("demo-") });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [session, user] = await Promise.all([auth(), getAuthor(id)]);
  if (!user) notFound();
  return <section className="profile_container">
    {!id.startsWith("demo-") ? <JsonLd data={{ "@context": "https://schema.org", "@graph": [
      { "@type": "ProfilePage", "@id": absoluteUrl(`/user/${encodeURIComponent(id)}`), url: absoluteUrl(`/user/${encodeURIComponent(id)}`), name: `${user.name || "Founder"} on Pitchify`, mainEntity: { "@type": "Person", name: user.name || "Founder", alternateName: user.username || undefined, description: user.bio || undefined, url: absoluteUrl(`/user/${encodeURIComponent(id)}`) } },
      breadcrumbs([{ name: "Pitchify", path: "/" }, { name: user.name || "Founder", path: `/user/${encodeURIComponent(id)}` }]),
    ] }} /> : null}
    <div className="profile_card"><div className="profile_title"><h1 className="text-24-black line-clamp-1 text-center uppercase">{user.name || "Founder"}</h1></div><Image src={user.image || "/demo/avatar-default.svg"} alt={user.name || "Founder"} width={220} height={220} unoptimized className="profile_image aspect-square" /><p className="text-30-extrabold mt-7 text-center">@{user.username || "founder"}</p><p className="text-14-normal mt-2 text-center">{user.bio || "Building something worth sharing."}</p></div>
    <div className="flex flex-1 flex-col gap-5 lg:-mt-5"><h2 className="text-30-bold">{session?.id === id ? "Your pitches" : "Ideas from this founder"}</h2><ul className="card_grid-sm"><Suspense fallback={<StartupCardSkeleton />}><UserStartups id={id} /></Suspense></ul></div>
  </section>;
}

import Ping from "@/components/Ping";
import { client } from "@/sanity/lib/client";
import { STARTUP_VIEWS_QUERY } from "@/sanity/lib/queries";
import { writeClient } from "@/sanity/lib/write-client";
import { after } from "next/server";

export default async function View({ id }: { id: string }) {
  const post = await client.withConfig({ useCdn: false }).fetch(STARTUP_VIEWS_QUERY, { id });
  if (!post) return null;
  after(async () => {
    try { await writeClient.patch(id).setIfMissing({ views: 0 }).inc({ views: 1 }).commit(); }
    catch { console.error("Could not update the pitch view count."); }
  });
  return <div className="view-container"><div className="absolute -right-2 -top-2"><Ping /></div><p className="view-text"><span className="font-black">Views: {post.views ?? 0}</span></p></div>;
}

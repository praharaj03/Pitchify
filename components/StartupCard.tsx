import { formatDate } from "@/lib/utils";
import { ArrowUpRight, EyeIcon } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Skeleton } from "@/components/ui/skeleton";
import type { StartupSummary } from "@/lib/startup-types";

export type StartupTypeCard = StartupSummary;

export default function StartupCard({ post }: { post: StartupSummary }) {
  const { _createdAt, views, author, title, category, _id, image, description, demo } = post;
  return (
    <li className="startup-card group flex h-full flex-col">
      <div className="flex-between gap-2">
        <p className="startup-card_date text-xs">{demo ? "Demo pitch" : formatDate(_createdAt)}</p>
        {demo ? <span className="text-xs font-medium text-black-300">Sample concept</span> : <span className="flex items-center gap-1 text-sm"><EyeIcon className="size-4 text-primary" aria-hidden="true" />{views ?? 0}</span>}
      </div>
      <Link href={`/startup/${_id}`} className="relative mt-5 block aspect-[16/10] overflow-hidden rounded-xl bg-primary-100">
        <Image src={image || "/demo/placeholder.svg"} alt={`${title || "Startup"} preview`} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
      </Link>
      <div className="mt-5 flex items-center justify-between gap-3">
        <Link href={`/startup/${_id}`}><h3 className="text-26-semibold line-clamp-1">{title || "Untitled startup"}</h3></Link>
        <ArrowUpRight className="size-5 shrink-0 text-black-300" aria-hidden="true" />
      </div>
      <p className="startup-card_desc !line-clamp-3 flex-1">{description || "A new idea worth exploring."}</p>
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/10 pt-4">
        {author?._id ? <Link href={`/user/${author._id}`} className="flex min-w-0 items-center gap-2 text-sm"><Image src={author.image || "/demo/avatar-default.svg"} alt="" width={30} height={30} unoptimized className="size-[30px] rounded-full object-cover" /><span className="truncate">{author.name || "Founder"}</span></Link> : <span className="text-sm text-black-300">Independent founder</span>}
        <Link href={`/?query=${encodeURIComponent(category || "")}`} className="shrink-0 rounded-full bg-primary-100 px-3 py-1.5 text-xs font-semibold">{category || "Startup"}</Link>
      </div>
    </li>
  );
}

export const StartupCardSkeleton = () => <>{[0, 1, 2].map((index) => <li key={index}><Skeleton className="startup-card_skeleton" /></li>)}</>;

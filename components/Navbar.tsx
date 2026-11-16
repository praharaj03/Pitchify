import Link from "next/link";
import { auth, signOut, signIn } from "@/auth";
import { ArrowUpRight, LogOut, Rocket } from "lucide-react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function Navbar() {
  const session = await auth();
  return (
    <header className="border-b-2 border-black bg-white px-5 py-4 font-work-sans sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4" aria-label="Main navigation">
        <Link href="/" className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight" aria-label="Pitchify home"><span className="flex size-9 items-center justify-center rounded-lg bg-primary text-white"><Rocket className="size-5" aria-hidden="true" /></span>Pitchify<span className="text-primary">.</span></Link>
        <div className="flex items-center gap-4 text-sm font-semibold sm:gap-6">
          <Link href="/#discover" className="hidden hover:text-primary sm:block">Explore ideas</Link>
          {session?.user ? <>
            <Link href="/startup/create" className="nav-cta">Share your pitch <ArrowUpRight className="size-4" aria-hidden="true" /></Link>
            <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}><button type="submit" aria-label="Sign out" className="flex items-center gap-2 hover:text-primary"><LogOut className="size-5" aria-hidden="true" /><span className="hidden md:inline">Sign out</span></button></form>
            {session.id ? <Link href={`/user/${session.id}`} aria-label="Your profile"><Avatar className="size-9"><AvatarImage src={session.user.image || ""} alt="" /><AvatarFallback>{session.user.name?.slice(0, 2).toUpperCase() || "P"}</AvatarFallback></Avatar></Link> : null}
          </> : <form action={async () => { "use server"; await signIn("github", { redirectTo: "/" }); }}><button type="submit" className="nav-cta"><GitHubLogoIcon className="size-4" aria-hidden="true" /><span>Sign in<span className="hidden sm:inline"> with GitHub</span></span></button></form>}
        </div>
      </nav>
    </header>
  );
}

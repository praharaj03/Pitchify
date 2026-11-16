import Navbar from "@/components/Navbar";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
    return (
        <div className="font-work-sans">
            <Navbar />

            <main id="main-content">{children}</main>
            <footer className="border-t-2 border-black bg-white px-6 py-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4"><div><Link href="/" className="text-xl font-extrabold">Pitchify<span className="text-primary">.</span></Link><p className="mt-1 text-xs text-black-300">A little courage. A world of possibility.</p></div><p className="text-xs text-black-300">Built for founders, makers, and the endlessly curious.</p><Link href="/#discover" className="text-sm font-semibold hover:text-primary">Explore the ideas →</Link></div></footer>
        </div>
    )
}

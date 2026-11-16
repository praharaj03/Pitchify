import Link from "next/link";

export default function NotFound() {
  return <section className="section_container py-24 text-center"><p className="text-sm font-bold uppercase tracking-widest text-primary">404 · A little off the map</p><h1 className="my-5 text-4xl font-extrabold">This idea hasn’t landed here.</h1><p className="mb-8 text-black-300">The pitch or profile may have moved, or the link may be incomplete.</p><Link href="/" className="nav-cta">Discover more ideas →</Link></section>;
}

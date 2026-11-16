"use client";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="section_container py-24 text-center"><p className="text-sm font-bold uppercase tracking-widest text-primary">A small interruption</p><h1 className="my-5 text-4xl font-extrabold">We couldn’t load this page.</h1><p className="mb-8 text-black-300">Please try again in a moment. Your ideas are still worth sharing.</p><button onClick={reset} className="nav-cta">Try again</button></section>;
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="mx-auto flex min-h-dvh max-w-2xl flex-col justify-center px-6 py-16"
    >
      <p className="eyebrow">Error 404</p>
      <h1 className="mt-4 font-serif text-6xl leading-none tracking-tight text-balance sm:text-7xl">
        This page wandered <em className="text-accent italic">off the trail</em>.
      </h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
        The link may be old, or the page may have moved.
      </p>
      <Link href="/" className="button button-primary mt-10 w-fit">
        Back to the resume
      </Link>
    </main>
  );
}

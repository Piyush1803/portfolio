import type { Metadata } from "next";
import Link from "next/link";
import { Connector } from "@/components/ui/connector";

export const metadata: Metadata = { title: "Connector not found" };

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="shell grid min-h-[calc(100svh-4rem)] content-center items-center gap-12 py-16 md:grid-cols-[1fr_18rem]"
    >
      <div>
        <p className="font-mono text-pending">Error 404</p>
        <h1 className="mt-4 text-5xl sm:text-7xl">Faulted: connector not found</h1>
        <p className="mt-6 max-w-[46ch] text-lg text-muted">
          Nothing is plugged in at this address. The link may be old, or the page may have
          moved.
        </p>
        <Link href="/" className="button button-charge mt-8">
          Back to the start
        </Link>
      </div>
      <Connector faulted className="mx-auto w-48 md:w-full" />
    </main>
  );
}

"use client";

import { useEffect, useState } from "react";

/** The only live region on the page. The log console never writes to it. */
export function Announcer() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    const listen = (event: Event) => setMessage((event as CustomEvent<string>).detail);
    window.addEventListener("announce", listen);
    return () => window.removeEventListener("announce", listen);
  }, []);

  return (
    <div role="status" aria-live="polite" className="sr-only">
      {message}
    </div>
  );
}

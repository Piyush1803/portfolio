"use client";

import { useEffect, useRef } from "react";
import type { Message } from "@/lib/message";
import { send } from "@/lib/session";

/**
 * A page section that is also one step of the session. Reaching it sends its
 * OCPP message and sets `data-live`, which the CSS effects key off.
 * `data-inview` follows visibility so looping effects stop off-screen.
 */
export function SessionSection({
  id,
  message,
  labelledBy,
  className = "",
  children,
}: {
  id: string;
  message: Message;
  labelledBy: string;
  className?: string;
  children: React.ReactNode;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;

    const reach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        section.dataset.live = "";
        send(message);
        reach.disconnect();
      },
      // The tall top margin also counts sections a jump has skipped over.
      { rootMargin: "99999px 0px -35% 0px" },
    );
    const view = new IntersectionObserver(([entry]) => {
      section.toggleAttribute("data-inview", entry.isIntersecting);
    });
    reach.observe(section);
    view.observe(section);

    return () => {
      reach.disconnect();
      view.disconnect();
    };
  }, [message]);

  return (
    <section
      ref={root}
      id={id}
      tabIndex={-1}
      aria-labelledby={labelledBy}
      className={className}
    >
      {children}
    </section>
  );
}

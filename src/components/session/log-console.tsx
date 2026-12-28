"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon } from "@/components/ui/icons";
import { useSessionLog } from "@/lib/session";
import { useMedia } from "@/lib/use-media";

/**
 * Streams the session's OCPP messages. It is decoration for people who can see
 * it, so screen readers get the toggle but never the lines.
 */
export function LogConsole() {
  const lines = useSessionLog();
  const roomy = useMedia("(min-width: 80rem)");
  const [choice, setChoice] = useState<boolean | null>(null);
  const open = choice ?? roomy;
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    body.current?.scrollTo({ top: body.current.scrollHeight });
  }, [lines, open]);

  return (
    <aside
      aria-label="OCPP session log"
      className="fixed right-4 bottom-4 z-30 w-fit max-w-[calc(100vw-2rem)] font-mono text-xs"
    >
      <AnimatePresence initial={false}>
        {open && (
          <m.div
            key="lines"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            id="session-log"
            className="rounded-t-lg border border-b-0 border-line bg-panel"
          >
            <div
              ref={body}
              aria-hidden="true"
              data-lenis-prevent
              className="h-32 w-72 max-w-full overflow-y-auto p-3 leading-relaxed"
            >
              {lines.map(({ id, time, direction, text }) => (
                <p key={id} className="break-words">
                  <span className="text-muted">[{time}]</span>{" "}
                  <span className={direction === "→" ? "text-pending" : "text-charge-ink"}>
                    {direction}
                  </span>{" "}
                  {text}
                </p>
              ))}
            </div>
          </m.div>
        )}
      </AnimatePresence>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="session-log"
        onClick={() => setChoice(!open)}
        className={`ml-auto flex min-h-11 items-center justify-between gap-3 border border-line bg-panel px-3 hover:border-charge-ink ${open ? "w-full rounded-b-lg" : "rounded-lg"}`}
      >
        OCPP log
        <span className={open ? "" : "rotate-180"}>
          <ChevronIcon />
        </span>
      </button>
    </aside>
  );
}

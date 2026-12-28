"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useId, useRef, useState } from "react";
import type { ResumeLink } from "@/lib/resumes";
import { ChevronIcon, DownloadIcon } from "./icons";

/** Room the open list needs below the button, in pixels. */
const listHeight = 210;

export function ResumeMenu({
  resumes,
  className = "",
}: {
  resumes: ResumeLink[];
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const [above, setAbove] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (resumes.length === 0) return null;

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={(event) => {
          const { bottom } = event.currentTarget.getBoundingClientRect();
          setAbove(window.innerHeight - bottom < listHeight);
          setOpen(!open);
        }}
        className={`button ${className}`}
      >
        <DownloadIcon />
        Download resume
        <ChevronIcon />
      </button>
      <AnimatePresence>
        {open && (
          <m.ul
            id={listId}
            initial={{ opacity: 0, y: above ? 6 : -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: above ? 6 : -6 }}
            className={`absolute left-0 z-30 w-72 max-w-[calc(100vw-2.5rem)] rounded-2xl border border-line bg-surface p-1.5 shadow-lg ${above ? "bottom-full mb-2" : "top-full mt-2"}`}
          >
            {resumes.map(({ label, href }, index) => (
              <li key={href}>
                <a
                  href={href}
                  download
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-xl px-3 transition-colors hover:bg-accent hover:text-accent-foreground"
                >
                  {label}
                  {index === 0 && <span className="text-sm opacity-80">Default</span>}
                </a>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

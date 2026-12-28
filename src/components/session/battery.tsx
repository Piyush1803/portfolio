"use client";

import { useEffect, useRef } from "react";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-media";

/** With reduced motion the level moves in steps, one per section. */
const sectionCount = 8;

export function Battery({ href }: { href: string }) {
  const fill = useRef<HTMLSpanElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let cancelled = false;
    let stop = () => {};

    const show = (level: number) => {
      if (fill.current) fill.current.style.transform = `scaleX(${level})`;
      if (label.current) label.current.textContent = `${Math.round(level * 100)}%`;
    };

    const start = async () => {
      const { gsap, ScrollTrigger } = await loadGsap();
      if (cancelled) return;
      const charge = { level: 0 };

      if (reduced) {
        const trigger = ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: ({ progress }) =>
            show(Math.round(progress * (sectionCount - 1)) / (sectionCount - 1)),
        });
        stop = () => trigger.kill();
        return;
      }

      const tween = gsap.to(charge, {
        level: 1,
        ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        onUpdate: () => show(charge.level),
      });
      stop = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    };

    // The level is 0% until the page moves, so nothing is needed before that.
    if (window.scrollY > 0) start();
    else window.addEventListener("scroll", start, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", start);
      stop();
    };
  }, [reduced]);

  return (
    <a
      href={href}
      title="Charge level: how far down the page you are"
      className="flex min-h-11 items-center gap-2 rounded px-1 font-mono text-sm tabular-nums"
    >
      <span className="sr-only">Jump to contact</span>
      <span ref={label} aria-hidden="true" className="w-[4ch] text-right">
        0%
      </span>
      <span aria-hidden="true" className="flex items-center">
        <span className="block h-5 w-10 overflow-hidden rounded-[3px] border-2 border-ink p-[2px]">
          <span
            ref={fill}
            className="block h-full origin-left bg-charge-ink"
            style={{ transform: "scaleX(0)" }}
          />
        </span>
        <span className="h-2 w-[3px] rounded-r-sm bg-ink" />
      </span>
    </a>
  );
}

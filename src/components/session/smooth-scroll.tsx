"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/gsap";
import { useMedia } from "@/lib/use-media";

/** Long enough for the first paint and hydration to finish undisturbed. */
const startAfter = 600;

/**
 * Lenis drives wheel scrolling for mouse and trackpad users. Touch screens and
 * reduced motion keep native scrolling.
 */
export function SmoothScroll() {
  const enabled = useMedia(
    "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
  );

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    let stop = () => {};

    const start = async () => {
      const [{ gsap, ScrollTrigger }, { default: Lenis }] = await Promise.all([
        loadGsap(),
        import("lenis"),
      ]);
      if (cancelled) return;

      const lenis = new Lenis({ autoRaf: false, lerp: 0.14 });
      const raf = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      const onClick = (event: MouseEvent) => {
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey) return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
        if (!link || link.pathname !== window.location.pathname) return;
        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        window.history.pushState(null, "", link.hash);
        target.focus({ preventScroll: true });
        lenis.scrollTo(target, { duration: 1 });
      };
      document.addEventListener("click", onClick);

      stop = () => {
        document.removeEventListener("click", onClick);
        gsap.ticker.remove(raf);
        lenis.destroy();
      };
    };
    const timer = window.setTimeout(start, startAfter);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stop();
    };
  }, [enabled]);

  return null;
}

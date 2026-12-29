"use client";

import { useEffect, useRef } from "react";

/** Same condition as the pinned layout in globals.css. */
const PINNED = "(prefers-reduced-motion: no-preference) and (min-height: 30rem)";

/** Each chapter rests for 0.6 of its scroll distance, then slides for 0.4. */
const REST = 0.6;
const SLIDE = 1 - REST;

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** Pins the chapters and ties the line and the sideways slide to the scroll. */
export function StoryTrack({ chapters, children }: { chapters: number; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = ref.current;
    const stage = track?.firstElementChild as HTMLElement | null | undefined;
    if (!track || !stage) return;

    const items = [...track.querySelectorAll<HTMLElement>(".story-chapter")];
    const media = window.matchMedia(PINNED);
    let near = false;
    let frame = 0;
    let position = 0;

    /** Scroll position in chapters: 0 when the first one pins, 1 at the second. */
    const target = () => {
      const chapter = (track.offsetHeight - stage.offsetHeight) / (items.length - SLIDE);
      return -track.getBoundingClientRect().top / chapter;
    };

    const draw = () => {
      const whole = Math.min(items.length - 1, Math.max(0, Math.floor(position)));
      const slide = whole === items.length - 1 ? 0 : clamp((position - whole - REST) / SLIDE);
      const pan = whole + slide * slide * (3 - 2 * slide);

      track.style.setProperty("--pan", pan.toFixed(4));
      items.forEach((item, index) => {
        item.style.setProperty("--d", clamp((position - index + SLIDE) / 0.8).toFixed(3));
        item.style.setProperty("--o", clamp(1 - Math.abs(index - pan) * 2.2).toFixed(3));
      });
    };

    const tick = () => {
      const goal = target();
      position += (goal - position) * 0.22;
      const settled = Math.abs(goal - position) < 0.002;
      if (settled) position = goal;
      frame = settled ? 0 : requestAnimationFrame(tick);
      draw();
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (media.matches) {
        position = target();
        draw();
      } else {
        track.style.removeProperty("--pan");
        items.forEach((item) => item.removeAttribute("style"));
      }
    };

    const onScroll = () => {
      if (near && media.matches && !frame) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        reset();
      },
      { rootMargin: "25% 0px" },
    );

    observer.observe(track);
    media.addEventListener("change", reset);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      media.removeEventListener("change", reset);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="story no-print"
      style={{ "--chapters": chapters } as React.CSSProperties}
    >
      <div className="story-stage">
        <ol className="story-chapters">{children}</ol>
      </div>
    </div>
  );
}

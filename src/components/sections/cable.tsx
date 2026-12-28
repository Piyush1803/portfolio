"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { loadGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/use-media";

/** How many stops the current has reached. Starts with all of them lit. */
const Reached = createContext(Number.POSITIVE_INFINITY);

/** Where on the screen the front of the current sits, from the top. */
const FRONT = 0.62;
const PARTICLE_GAP = 74;
const PARTICLE_SPEED = 110;

type Route = {
  width: number;
  height: number;
  length: number;
  /** Points along the path, `step` apart. */
  points: { x: number; y: number }[];
  step: number;
  stops: number[];
};

/** Follows the stops, with a little slack hanging to alternate sides. */
function pathThrough(x: number, stops: number[], height: number, slack: number) {
  const ys = [0, ...stops, height];
  let d = `M${x} 0`;
  for (let i = 1; i < ys.length; i++) {
    const drop = ys[i] - ys[i - 1];
    const sag = Math.min(slack, drop * 0.12);
    const bend = x + (i % 2 ? sag : -sag);
    d += `C${bend} ${ys[i - 1] + drop * 0.35} ${bend} ${ys[i] - drop * 0.35} ${x} ${ys[i]}`;
  }
  return d;
}

/**
 * The energy cable beside the timeline. The lit length follows scroll, and
 * particles on one canvas show current moving through the lit part.
 */
export function Cable({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const lit = useRef<SVGPathElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [reached, setReached] = useState(Number.POSITIVE_INFINITY);
  const reduced = useReducedMotion();

  useEffect(() => {
    const box = root.current;
    const drawing = svg.current;
    const wire = lit.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!box || !drawing || !wire || !surface || !context) return;

    let route: Route | null = null;
    let front = 0;
    let frame = 0;
    let visible = false;
    let cancelled = false;
    let stopScrub = () => {};
    let color = getComputedStyle(surface).color;

    const setFront = (progress: number) => {
      if (!route) return;
      const y = progress * box.clientHeight;
      const index = route.points.findIndex((point) => point.y >= y);
      front = index < 0 ? route.length : index * route.step;
      wire.style.strokeDashoffset = String(route.length - front);
      setReached(route.stops.filter((stop) => stop <= y + 1).length);
    };

    /** Lays the cable out for the current size. Returns false if nothing changed. */
    const measure = () => {
      const width = drawing.clientWidth;
      const height = box.clientHeight;
      if (route?.width === width && route.height === height) return false;
      const top = box.getBoundingClientRect().top;
      const stops = [...box.querySelectorAll("[data-stop]")].map((stop) => {
        const { top: stopTop, height: stopHeight } = stop.getBoundingClientRect();
        return stopTop + stopHeight / 2 - top;
      });
      const straight = width < 60;
      const d = pathThrough(width / 2, stops, height, straight ? 0 : 34);
      drawing.querySelectorAll("path").forEach((path) => path.setAttribute("d", d));

      // Asking the browser for points is slow, so skip it for the straight rail.
      const length = straight ? height : wire.getTotalLength();
      const step = 6;
      const points = Array.from({ length: Math.ceil(length / step) + 1 }, (_, index) => {
        const at = index * step;
        const { x, y } = straight ? { x: width / 2, y: at } : wire.getPointAtLength(at);
        return { x, y };
      });
      route = { width, height, length, points, step, stops };
      wire.style.strokeDasharray = String(length);

      const ratio = Math.min(window.devicePixelRatio, 2);
      surface.width = width * ratio;
      surface.height = height * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      return true;
    };

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (!route) return;
      const { top } = surface.getBoundingClientRect();
      const from = Math.max(0, -top - 20);
      const to = Math.min(surface.clientHeight, window.innerHeight - top + 20);
      context.clearRect(0, from - 10, surface.clientWidth, to - from + 20);
      context.fillStyle = color;
      const shift = ((time / 1000) * PARTICLE_SPEED) % PARTICLE_GAP;
      for (let at = shift; at < front; at += PARTICLE_GAP) {
        for (let tail = 0; tail < 4; tail++) {
          const point = route.points[Math.floor((at - tail * 6) / route.step)];
          if (!point || point.y < from || point.y > to) continue;
          context.globalAlpha = 1 - tail * 0.24;
          context.beginPath();
          context.arc(point.x, point.y, 3 - tail * 0.5, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const view = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting === visible) return;
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    const onTheme = () => {
      color = getComputedStyle(surface).color;
    };

    const startStatic = () => {
      const resize = new ResizeObserver(() => {
        if (measure()) wire.style.strokeDashoffset = "0";
      });
      resize.observe(box);
      stopScrub = () => resize.disconnect();
    };

    const start = async () => {
      measure();
      const { gsap, ScrollTrigger } = await loadGsap();
      if (cancelled) return;
      const current = { progress: 0 };
      const tween = gsap.to(current, {
        progress: 1,
        ease: "none",
        scrollTrigger: {
          trigger: box,
          start: `top ${FRONT * 100}%`,
          end: `bottom ${FRONT * 100}%`,
          scrub: 0.35,
        },
        onUpdate: () => setFront(current.progress),
      });
      // The page may already have jumped past here, with no scroll event to come.
      tween.scrollTrigger?.refresh();
      tween.progress(tween.scrollTrigger?.progress ?? 0);
      setFront(current.progress);

      const resize = new ResizeObserver(() => {
        if (!measure()) return;
        ScrollTrigger.refresh();
        setFront(current.progress);
      });
      resize.observe(box);
      view.observe(box);
      window.addEventListener("themechange", onTheme);
      stopScrub = () => {
        resize.disconnect();
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    };

    // Set up one screen ahead of the section, so page load does none of this.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        if (reduced) startStatic();
        else start();
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(box);

    return () => {
      cancelled = true;
      near.disconnect();
      cancelAnimationFrame(frame);
      view.disconnect();
      window.removeEventListener("themechange", onTheme);
      stopScrub();
    };
  }, [reduced]);

  return (
    <div ref={root} className="relative pl-10 lg:pl-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-6 lg:w-28"
      >
        <svg ref={svg} className="absolute inset-0 size-full overflow-visible" fill="none">
          <path className="stroke-line [stroke-width:8] lg:[stroke-width:16]" />
          <path className="stroke-panel [stroke-width:5] lg:[stroke-width:12]" />
          <path
            ref={lit}
            className="stroke-charge-ink [stroke-width:2] lg:[stroke-width:3]"
          />
        </svg>
        <canvas ref={canvas} className="absolute inset-0 size-full text-charge-ink" />
      </div>
      <Reached value={reached}>{children}</Reached>
    </div>
  );
}

const Lit = createContext(true);

/** One job on the cable. Lights up when the current gets to it. */
export function Stop({ index, children }: { index: number; children: React.ReactNode }) {
  const lit = index < useContext(Reached);

  return (
    <li className="group/stop relative pb-20 last:pb-4 lg:pb-28" data-lit={lit}>
      <span
        data-stop
        aria-hidden="true"
        className="absolute top-1.5 -left-10 grid size-6 place-items-center rounded-full border-2 border-line bg-ground transition-colors duration-200 group-data-[lit=true]/stop:border-charge-ink lg:top-1 lg:-left-[8.750rem] lg:size-10"
      >
        <span className="size-2.5 rounded-full bg-line transition-colors duration-200 group-data-[lit=true]/stop:bg-charge-ink lg:size-4" />
      </span>
      <Lit value={lit}>{children}</Lit>
    </li>
  );
}

/** Counts up the first time its stop is lit. Screen readers get the result. */
export function CountUp({
  value,
  prefix = "",
  suffix,
}: {
  value: number;
  prefix?: string;
  suffix: string;
}) {
  const lit = useContext(Lit);
  const output = useRef<HTMLSpanElement>(null);
  const waiting = useRef(false);

  useEffect(() => {
    const element = output.current;
    if (!element) return;
    const show = (amount: number) => {
      element.textContent = `${prefix}${Math.round(amount)}${suffix}`;
    };

    if (!lit) {
      if (!element.dataset.counted) {
        waiting.current = true;
        show(0);
      }
      return;
    }
    if (!waiting.current) return;
    waiting.current = false;
    element.dataset.counted = "";

    const started = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - started) / 700);
      show(value * (1 - (1 - progress) ** 3));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [lit, prefix, suffix, value]);

  const final = `${prefix}${value}${suffix}`;
  return (
    <>
      <span className="sr-only">{final}</span>
      <span ref={output} aria-hidden="true">
        {final}
      </span>
    </>
  );
}

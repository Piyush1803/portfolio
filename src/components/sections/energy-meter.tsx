"use client";

import { useEffect, useRef } from "react";
import { chargeRate, sessionEnergy } from "@/lib/session";
import { useReducedMotion } from "@/lib/use-media";

/** Energy a car would have taken at this rate since the page opened. */
export function EnergyMeter() {
  const output = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = output.current;
    if (!element) return;
    let timer = 0;
    const show = () => {
      element.textContent = sessionEnergy().toFixed(4);
    };
    const view = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      show();
      timer = window.setInterval(show, reduced ? 5000 : 120);
    });
    view.observe(element);
    return () => {
      window.clearInterval(timer);
      view.disconnect();
    };
  }, [reduced]);

  return (
    <div aria-hidden="true" className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
      <p className="font-mono text-4xl font-medium text-charge-ink tabular-nums sm:text-5xl">
        <span ref={output}>0.0000</span>
        <span className="ml-2 text-xl text-muted">kWh</span>
      </p>
      <p className="text-sm text-muted">
        Simulated: your visit so far, charging at {chargeRate} kW
      </p>
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { sessionEnergy, sessionSeconds } from "@/lib/session";

/** The visitor's own session, for the receipt. */
export function VisitMeter() {
  const output = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const show = () => {
      if (!output.current) return;
      const seconds = Math.floor(sessionSeconds());
      const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
      const rest = String(seconds % 60).padStart(2, "0");
      output.current.textContent = `${minutes}:${rest}, ${sessionEnergy().toFixed(3)} kWh`;
    };
    show();
    const timer = window.setInterval(show, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return <span ref={output}>00:00, 0.000 kWh</span>;
}

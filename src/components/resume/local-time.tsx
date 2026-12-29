"use client";

import { useSyncExternalStore } from "react";

const formatter = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
}

const getSnapshot = () => formatter.format(new Date()).toUpperCase();
const getServerSnapshot = () => "";

function partOfDay() {
  const hour = Number(
    new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", hour12: false }).format(new Date()),
  );
  if (hour < 6 || hour >= 22) return "probably asleep";
  if (hour < 12) return "morning there";
  if (hour < 17) return "afternoon there";
  return "evening there";
}

export function LocalTime() {
  const time = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <p className="eyebrow no-print flex min-h-5 items-center gap-2" aria-live="off">
      {time ? (
        <>
          <span>Delhi</span>
          <span aria-hidden="true" className="h-px w-4 bg-line" />
          <time className="text-foreground tabular-nums">{time} IST</time>
          <span className="normal-case tracking-normal">&middot; {partOfDay()}</span>
        </>
      ) : null}
    </p>
  );
}

import { useSyncExternalStore } from "react";
import { NOW, type Message } from "./message";

/**
 * The page is one charging session. Each section is one OCPP message, and
 * reaching a section sends it. This is the small store the log console reads.
 * The messages themselves are built on the server, in session-messages.ts.
 */

export type LogLine = {
  id: number;
  time: string;
  direction: "→" | "←";
  text: string;
};

const none: LogLine[] = [];
let lines = none;
const sent = new Set<string>();
const queue: Message[] = [];
let sending = false;
const listeners = new Set<() => void>();

function push(direction: LogLine["direction"], text: string) {
  const now = new Date();
  lines = [
    ...lines,
    {
      id: lines.length,
      time: now.toLocaleTimeString("en-GB", { hour12: false }),
      direction,
      text: text.replace(NOW, `${now.toISOString().slice(0, 19)}Z`),
    },
  ];
  listeners.forEach((listener) => listener());
}

/** Waits for each reply before the next request, as a real charge point does. */
function sendNext() {
  const message = queue.shift();
  sending = message !== undefined;
  if (!message) return;
  push("→", `${message.step} ${JSON.stringify(message.request)}`);
  window.setTimeout(() => {
    push("←", JSON.stringify(message.response));
    window.setTimeout(sendNext, 120);
  }, 380);
}

/** Queues a step the first time its section is reached, in session order. */
export function send(message: Message) {
  if (sent.has(message.step)) return;
  sent.add(message.step);
  queue.push(message);
  queue.sort((a, b) => a.order - b.order);
  if (sending) return;
  sending = true;
  // Sections reached together arrive together, so let them all queue first.
  window.setTimeout(sendNext, 0);
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export const useSessionLog = () =>
  useSyncExternalStore(
    subscribe,
    () => lines,
    () => none,
  );

/** Rate the simulated session charges at, in kW. */
export const chargeRate = 7.4;

/** Seconds since the page opened. */
export const sessionSeconds = () => performance.now() / 1000;

/** Energy the simulated session has delivered since the page opened, in kWh. */
export const sessionEnergy = () => (chargeRate * sessionSeconds()) / 3600;

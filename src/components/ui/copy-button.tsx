"use client";

import { useEffect, useState } from "react";
import { announce } from "@/lib/announce";
import { CheckIcon, CopyIcon } from "./icons";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const reset = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(reset);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      announce(`${label} copied`);
    } catch {
      announce(`Copying is blocked in this browser. The ${label.toLowerCase()} is ${value}`);
    }
  }

  return (
    <button type="button" onClick={copy} className="button">
      {copied ? <CheckIcon /> : <CopyIcon />}
      {copied ? "Copied" : `Copy ${label.toLowerCase()}`}
    </button>
  );
}

"use client";

import { useState } from "react";
import type { SkillGroup } from "@/content/profile";

type Usage = Record<string, string[]>;

export function SkillsExplorer({ groups, usage }: { groups: SkillGroup[]; usage: Usage }) {
  const [selected, setSelected] = useState<string | null>(null);
  const usedIn = selected ? usage[selected] : null;

  return (
    <div>
      <p className="mb-5 text-sm leading-relaxed text-muted">
        Tap a highlighted skill to see where I&apos;ve used it.
      </p>

      <dl className="flex flex-col border-t border-line">
        {groups.map((group) => (
          <div
            key={group.name}
            className="grid gap-2 border-b border-line py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
          >
            <dt className="eyebrow pt-1">{group.name}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const projects = usage[item];
                  const isSelected = selected === item;
                  const dimmed = selected !== null && !isSelected;
                  const base = `rounded-full border px-3 py-1 text-sm transition duration-300 ease-calm ${
                    dimmed ? "opacity-40" : "opacity-100"
                  }`;

                  if (!projects) {
                    return (
                      <li key={item} className={`${base} border-line text-foreground`}>
                        {item}
                      </li>
                    );
                  }

                  return (
                    <li key={item}>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelected(isSelected ? null : item)}
                        className={`${base} inline-flex items-center gap-2 ${
                          isSelected
                            ? "border-accent bg-accent text-accent-foreground"
                            : "border-accent/40 text-foreground hover:-translate-y-0.5 hover:border-accent hover:text-accent"
                        }`}
                      >
                        {item}
                        <span
                          className={`text-xs tabular-nums ${isSelected ? "" : "text-muted"}`}
                          aria-label={`used in ${projects.length} project${projects.length > 1 ? "s" : ""}`}
                        >
                          {projects.length}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <div aria-live="polite" className="min-h-16 pt-5">
        {selected && usedIn ? (
          <p key={selected} className="rise text-pretty leading-relaxed text-muted">
            <span className="text-foreground">{selected}</span> shows up in{" "}
            {usedIn.map((name, i) => (
              <span key={name}>
                <a
                  href="#projects"
                  className="font-serif text-lg text-accent underline decoration-accent/30 underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {name}
                </a>
                {i < usedIn.length - 2 ? ", " : i === usedIn.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </div>
  );
}

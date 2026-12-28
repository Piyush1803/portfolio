"use client";

import { useEffect, useState } from "react";
import { navItems } from "./nav-items";

export function Nav() {
  const [active, setActive] = useState<string>(navItems[0].id);

  useEffect(() => {
    const targets = navItems
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <nav aria-label="Sections" className="mt-14 hidden lg:block">
      <ul className="flex flex-col">
        {navItems.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center gap-4 py-2.5"
              >
                <span
                  aria-hidden="true"
                  className={`h-px transition-all duration-500 ease-calm ${
                    isActive
                      ? "w-16 bg-accent"
                      : "w-8 bg-muted group-hover:w-16 group-hover:bg-foreground"
                  }`}
                />
                <span
                  className={`eyebrow transition-colors duration-300 ${
                    isActive ? "text-foreground" : "group-hover:text-foreground"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

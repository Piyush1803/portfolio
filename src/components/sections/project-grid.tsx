"use client";

import { useMotionValue, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import type { Project } from "@/content/profile";
import { useMedia } from "@/lib/use-media";
import { ProjectDrawer } from "./project-drawer";

const stiff = { stiffness: 500, damping: 45 };
const maxTilt = 3.5;

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className={
              index === 0
                ? "sm:col-span-2 lg:col-span-4"
                : index === 1
                  ? "sm:col-span-2 lg:col-span-2"
                  : "last:sm:max-lg:col-span-2 lg:col-span-2"
            }
          >
            <ProjectCard
              project={project}
              featured={index === 0}
              onOpen={() => setSelected(project)}
            />
          </li>
        ))}
      </ul>
      <ProjectDrawer project={selected} onClose={() => setSelected(null)} />
    </>
  );
}

function ProjectCard({
  project,
  featured,
  onOpen,
}: {
  project: Project;
  featured: boolean;
  onOpen: () => void;
}) {
  const card = useRef<HTMLDivElement>(null);
  const canTilt = useMedia(
    "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
  );
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, stiff);
  const rotateY = useSpring(tiltY, stiff);

  function onPointerMove(event: React.PointerEvent) {
    if (!canTilt || !card.current) return;
    const { left, top, width, height } = card.current.getBoundingClientRect();
    tiltY.set(((event.clientX - left) / width - 0.5) * 2 * maxTilt);
    tiltX.set(((event.clientY - top) / height - 0.5) * -2 * maxTilt);
  }

  function onPointerLeave() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <m.article
      ref={card}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className="charging relative flex h-full flex-col rounded-xl border border-line bg-panel p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className={featured ? "text-3xl sm:text-4xl lg:text-5xl" : "text-2xl"}>
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-3 focus-visible:after:outline-charge-ink"
          >
            {project.name}
          </button>
        </h3>
        {project.badge && (
          <span className="mt-0.5 rounded border border-pending px-2 py-0.5 font-mono text-xs text-pending">
            {project.badge}
          </span>
        )}
      </div>
      <p className="mt-2 text-muted">{project.kind}</p>
      <p className={`mt-5 max-w-[56ch] ${featured ? "text-lg sm:text-xl" : ""}`}>
        {project.summary}
      </p>
      {featured && project.highlights && (
        <ul className="mt-6 grid gap-x-8 gap-y-2.5 md:grid-cols-2">
          {project.highlights.map((item) => (
            <li
              key={item}
              className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-2.5 before:bg-charge-ink"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
      <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Tech stack">
        {project.stack.map((item) => (
          <li key={item} className="chip">
            {item}
          </li>
        ))}
      </ul>
    </m.article>
  );
}

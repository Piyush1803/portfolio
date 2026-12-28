"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef } from "react";
import { ExternalLink } from "@/components/ui/external-link";
import { CloseIcon, GitHubIcon } from "@/components/ui/icons";
import { isReady } from "@/content/links";
import type { Project } from "@/content/profile";

/**
 * A native modal dialog, so focus trapping, Escape and focus return come from
 * the browser. It closes once the panel has finished sliding out.
 */
export function ProjectDrawer({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (project && !dialog.current?.open) dialog.current?.showModal();
  }, [project]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent text-ink backdrop:bg-black/60"
    >
      <AnimatePresence onExitComplete={() => dialog.current?.close()}>
        {project && (
          <m.div
            key="panel"
            initial={{ x: "100%", opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
            className="ml-auto flex h-full w-full max-w-xl flex-col overflow-y-auto border-l border-line bg-panel p-6 sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              className="-mr-2 ml-auto grid size-11 shrink-0 place-items-center rounded hover:text-charge-ink"
            >
              <span className="sr-only">Close details</span>
              <CloseIcon />
            </button>
            <h2 id="project-title" className="mt-2 text-4xl sm:text-5xl">
              {project.name}
            </h2>
            <p className="mt-3 text-lg text-muted">{project.kind}</p>
            {project.badge && (
              <p className="mt-4 w-fit rounded border border-pending px-2 py-0.5 font-mono text-xs text-pending">
                {project.badge}
              </p>
            )}
            <ul className="mt-8 space-y-4">
              {project.details.map((detail) => (
                <li
                  key={detail}
                  className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-2.5 before:bg-charge-ink"
                >
                  {detail}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-lg">Built with</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {isReady(project.demo) && (
                <ExternalLink href={project.demo} className="button button-charge">
                  Open live demo
                </ExternalLink>
              )}
              {project.repos.map(
                ({ label, url }) =>
                  isReady(url) && (
                    <ExternalLink key={url} href={url} className="button">
                      <GitHubIcon />
                      {label}
                    </ExternalLink>
                  ),
              )}
              {project.repoNote && <p className="text-muted">{project.repoNote}</p>}
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </dialog>
  );
}

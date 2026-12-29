import { ExternalLink } from "@/components/ui/external-link";
import { ArrowUpRightIcon, ChevronIcon } from "@/components/ui/icons";
import { isReady } from "@/content/links";
import { sections, visibleProjects } from "@/content/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";
import { SpotlightCard } from "./spotlight-card";

export function Projects() {
  return (
    <Section id="projects" title={sections.projects.title} intro={sections.projects.intro}>
      <ul className="flex flex-col gap-5">
        {visibleProjects.map((project, index) => {
          const links = [
            ...project.repos.filter((repo) => isReady(repo.url)),
            ...(isReady(project.demo) ? [{ label: "Live demo", url: project.demo }] : []),
          ];

          return (
            <li key={project.slug}>
              <Reveal delay={Math.min(index, 2) * 0.05}>
                <SpotlightCard className="rounded-3xl border border-line bg-surface p-6 transition duration-500 ease-calm hover:-translate-y-1 hover:border-accent/40 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow">{project.kind}</p>
                    {project.badge ? (
                      <span className="rounded-full border border-accent/40 px-3 py-0.5 text-xs font-medium text-accent">
                        {project.badge}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 font-serif text-2xl leading-snug text-balance text-foreground sm:text-3xl">
                    {project.name}
                  </h3>
                  <p className="mt-3 leading-relaxed text-pretty text-muted">{project.summary}</p>

                  {project.highlights ? (
                    <ul className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                      {project.highlights.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-foreground">
                          <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <details className="group/details mt-5">
                    <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                      How it&apos;s built
                      <span className="transition-transform duration-300 group-open/details:rotate-180">
                        <ChevronIcon />
                      </span>
                    </summary>
                    <ul className="mt-3 flex flex-col gap-2 border-l border-line pl-4">
                      {project.details.map((detail) => (
                        <li key={detail} className="text-sm leading-relaxed text-muted">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </details>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                    <ul className="flex flex-wrap gap-2" aria-label="Built with">
                      {project.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-background px-3 py-1 text-xs text-muted"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    {links.length > 0 ? (
                      <div className="flex flex-wrap gap-4">
                        {links.map((link) => (
                          <ExternalLink
                            key={link.url}
                            href={link.url}
                            className="inline-flex items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-accent"
                          >
                            {link.label}
                            <ArrowUpRightIcon />
                          </ExternalLink>
                        ))}
                      </div>
                    ) : project.repoNote ? (
                      <p className="text-sm text-muted italic">{project.repoNote}</p>
                    ) : null}
                  </div>
                </SpotlightCard>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

import { ExternalLink } from "@/components/ui/external-link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import {
  type PullRequestStatus,
  pullRequestUrl,
  pullRequests,
  sections,
} from "@/content/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";

const statusDot: Record<PullRequestStatus, string> = {
  Merged: "bg-accent",
  Approved: "bg-foreground",
  "In review": "border border-muted",
};

export function OpenSource() {
  return (
    <Section id="open-source" title={sections.openSource.title} intro={sections.openSource.intro}>
      <Reveal>
        <ul className="flex flex-col border-t border-line">
          {pullRequests.map((pr) => (
            <li key={`${pr.repo}-${pr.number}`} className="border-b border-line">
              <ExternalLink
                href={pullRequestUrl(pr)}
                className="group -mx-3 grid gap-2 rounded-xl px-3 py-5 transition-colors duration-300 hover:bg-surface sm:grid-cols-[7.5rem_1fr_auto] sm:gap-6"
              >
                <span className="flex items-center gap-2 pt-0.5 text-sm text-muted">
                  <span aria-hidden="true" className={`size-2 rounded-full ${statusDot[pr.status]}`} />
                  {pr.status}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="font-medium text-foreground transition-colors group-hover:text-accent">
                    {pr.project}
                    <span className="ml-2 text-sm font-normal text-muted tabular-nums">
                      #{pr.number}
                    </span>
                  </span>
                  <span className="text-sm leading-relaxed text-pretty text-muted">{pr.summary}</span>
                  {pr.note ? <span className="text-xs text-muted italic">{pr.note}</span> : null}
                </span>
                <span className="hidden text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent sm:block">
                  <ArrowUpRightIcon />
                </span>
              </ExternalLink>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

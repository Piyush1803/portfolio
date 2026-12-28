import { SessionSection } from "@/components/session/session-section";
import { ExternalLink } from "@/components/ui/external-link";
import { SectionHeader } from "@/components/ui/section-header";
import {
  pullRequests,
  pullRequestUrl,
  sections,
  type PullRequestStatus,
} from "@/content/profile";
import { messages } from "@/lib/session-messages";

const badge: Record<PullRequestStatus, string> = {
  Merged: "border-charge bg-charge text-on-charge",
  Approved: "border-charge-ink text-charge-ink",
  "In review": "border-pending text-pending",
};

export function OpenSource() {
  return (
    <SessionSection
      id="open-source"
      message={messages.openSource}
      labelledBy="open-source-title"
      className="py-24 lg:py-36"
    >
      <div className="shell overflow-x-clip">
        <SectionHeader
          id="open-source-title"
          {...sections.openSource}
          step={messages.openSource.step}
        />
        {/* The line each row of packets travels along is drawn by the items. */}
        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {pullRequests.map((pr, index) => (
            <li
              key={`${pr.repo}-${pr.number}`}
              className="relative pt-6 before:absolute before:top-0 before:-right-5 before:left-0 before:h-0.5 before:bg-line max-sm:before:right-0 sm:max-lg:nth-[2n]:before:right-0 lg:nth-[3n]:before:right-0"
            >
              <article
                className="packet relative flex h-full flex-col rounded-xl border border-line bg-panel p-6 before:absolute before:-top-[1.6875rem] before:left-6 before:size-2.5 before:rounded-[2px] before:bg-charge-ink after:absolute after:-top-[1.0625rem] after:left-[1.6875rem] after:h-4 after:w-0.5 after:bg-line hover:border-charge-ink"
                style={{ "--i": index } as React.CSSProperties}
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl leading-tight">
                    <ExternalLink
                      href={pullRequestUrl(pr)}
                      className="before:absolute before:inset-0 before:rounded-xl focus-visible:outline-none focus-visible:before:outline-2 focus-visible:before:outline-offset-3 focus-visible:before:outline-charge-ink"
                    >
                      {pr.project}
                    </ExternalLink>
                  </h3>
                  <span
                    className={`shrink-0 rounded border px-2 py-0.5 font-mono text-xs ${badge[pr.status]}`}
                  >
                    {pr.status}
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-sm text-muted">
                  {pr.repo} #{pr.number}
                </p>
                <p className="mt-5">{pr.summary}</p>
                {pr.note && <p className="mt-3 text-sm text-muted">{pr.note}</p>}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </SessionSection>
  );
}

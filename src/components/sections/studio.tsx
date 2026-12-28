import { SessionSection } from "@/components/session/session-section";
import { ExternalLink } from "@/components/ui/external-link";
import { StepTag } from "@/components/ui/section-header";
import { isReady } from "@/content/links";
import { beyond, flags, sections, studio } from "@/content/profile";
import { messages } from "@/lib/session-messages";

const beat = "M0 28H40l10-8 10 8h12l6 5 12-29 14 46 9-22h16l12-9 12 9H1200";

export function Studio() {
  return (
    <SessionSection
      id="studio"
      message={messages.studio}
      labelledBy={flags.showStudio ? "studio-title" : "beyond-title"}
      className="py-20 lg:py-28"
    >
      <div className="shell">
        <div className="mb-10 flex items-center gap-6">
          <svg
            viewBox="0 0 1200 56"
            className="h-14 min-w-0 flex-1"
            fill="none"
            strokeWidth="2.5"
            preserveAspectRatio="xMinYMid slice"
            aria-hidden="true"
          >
            <path d={beat} stroke="var(--line)" />
            <path d={beat} className="pulse" stroke="var(--charge-ink)" pathLength="1" />
          </svg>
          <StepTag step={messages.studio.step} />
        </div>
        <div className="grid gap-12 md:grid-cols-2">
          {flags.showStudio && (
            <div className="flex gap-5">
              <span
                aria-hidden="true"
                className="grid size-14 shrink-0 place-items-center rounded-xl bg-studio"
              >
                <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
                  <path d="M24 9.500a10 10 0 1 0 0 13" stroke="var(--ground)" strokeWidth="5" />
                </svg>
              </span>
              <div>
                <h2 id="studio-title" className="text-3xl">
                  {sections.studio.title}
                </h2>
                <p className="mt-4 text-lg">
                  {isReady(studio.url) ? (
                    <ExternalLink
                      href={studio.url}
                      className="link font-medium text-studio"
                    >
                      {studio.name}
                    </ExternalLink>
                  ) : (
                    <span className="font-medium text-studio">{studio.name}</span>
                  )}
                </p>
                <p className="mt-2 max-w-[46ch]">{studio.summary}</p>
                <ul className="mt-4 space-y-1">
                  {studio.work.map(({ label, detail, url }) => (
                    <li key={label} className="text-muted">
                      {detail}:{" "}
                      {isReady(url) ? (
                        <ExternalLink href={url} className="link text-ink">
                          {label}
                        </ExternalLink>
                      ) : (
                        label
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          <div>
            <h2 id="beyond-title" className="text-3xl">
              {sections.beyond.title}
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg">{beyond.summary}</p>
            {isReady(beyond.youtube) && (
              <p className="mt-4">
                <ExternalLink href={beyond.youtube} className="link">
                  Watch on YouTube
                </ExternalLink>
              </p>
            )}
          </div>
        </div>
      </div>
    </SessionSection>
  );
}

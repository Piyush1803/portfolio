import { ExternalLink } from "@/components/ui/external-link";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { isReady } from "@/content/links";
import { beyond, flags, sections, studio } from "@/content/profile";
import { Reveal } from "./reveal";

export function Elsewhere() {
  return (
    <Reveal>
      <div className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2">
        {flags.showStudio ? (
          <section aria-labelledby="studio-heading" className="flex flex-col gap-3 bg-background p-6 sm:p-8">
            <h2 id="studio-heading" className="eyebrow">
              {sections.studio.title}
            </h2>
            <p className="font-serif text-2xl text-foreground">
              {isReady(studio.url) ? (
                <ExternalLink
                  href={studio.url}
                  className="inline-flex items-center gap-1 transition-colors hover:text-accent"
                >
                  {studio.name}
                  <ArrowUpRightIcon />
                </ExternalLink>
              ) : (
                studio.name
              )}
            </p>
            <p className="text-sm leading-relaxed text-pretty text-muted">{studio.summary}</p>
            {studio.work.length > 0 ? (
              <ul className="mt-auto flex flex-col gap-1 pt-2">
                {studio.work.map((item) => (
                  <li key={item.label} className="text-sm">
                    {isReady(item.url) ? (
                      <ExternalLink
                        href={item.url}
                        className="font-medium text-foreground underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                      >
                        {item.label}
                      </ExternalLink>
                    ) : (
                      <span className="font-medium text-foreground">{item.label}</span>
                    )}
                    <span className="text-muted"> &middot; {item.detail}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ) : null}

        <section
          aria-labelledby="beyond-heading"
          className={`flex flex-col gap-3 bg-background p-6 sm:p-8 ${flags.showStudio ? "" : "sm:col-span-2"}`}
        >
          <h2 id="beyond-heading" className="eyebrow">
            {sections.beyond.title}
          </h2>
          <p className="font-serif text-2xl text-foreground">On the trail</p>
          <p className="text-sm leading-relaxed text-pretty text-muted">{beyond.summary}</p>
          {isReady(beyond.youtube) ? (
            <ExternalLink
              href={beyond.youtube}
              className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              Watch on YouTube
              <ArrowUpRightIcon />
            </ExternalLink>
          ) : null}
        </section>
      </div>
    </Reveal>
  );
}

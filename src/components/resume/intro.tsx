import { ThemeToggle } from "@/components/session/theme-toggle";
import { ExternalLink } from "@/components/ui/external-link";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";
import { ResumeMenu } from "@/components/ui/resume-menu";
import { profile } from "@/content/profile";
import { availableResumes } from "@/lib/resumes";
import { LocalTime } from "./local-time";
import { Nav } from "./nav";
import { RotatingWords } from "./rotating-words";

export function Intro() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <header className="flex flex-col justify-between gap-12 pt-16 pb-20 lg:sticky lg:top-0 lg:h-dvh lg:w-[44%] lg:py-24">
      <div>
        <p className="rise eyebrow flex items-center gap-3" style={{ "--i": 0 } as React.CSSProperties}>
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {profile.availability} &middot; {profile.openTo}
        </p>

        <h1
          className="rise mt-8 font-serif text-6xl leading-[0.95] font-normal tracking-tight text-balance sm:text-7xl"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          {first} <em className="text-accent italic">{rest.join(" ")}</em>
        </h1>

        <p
          className="rise mt-6 text-lg text-foreground"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          {profile.headline}
        </p>

        <p
          className="rise mt-5 font-serif text-2xl leading-snug text-foreground"
          style={{ "--i": 2 } as React.CSSProperties}
        >
          Building{" "}
          <RotatingWords
            words={["REST APIs", "data pipelines", "AI agents", "real-time systems", "payment flows"]}
          />
        </p>

        <p
          className="rise mt-4 max-w-sm leading-relaxed text-pretty text-muted"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          {profile.intro}
        </p>

        <div className="rise no-print" style={{ "--i": 4 } as React.CSSProperties}>
          <Nav />
        </div>
      </div>

      <div className="rise flex flex-col gap-5" style={{ "--i": 5 } as React.CSSProperties}>
      <LocalTime />
      <div className="no-print flex flex-wrap items-center gap-3">
        {availableResumes.length > 0 ? (
          <ResumeMenu resumes={availableResumes} className="button-primary" />
        ) : (
          <a href={`mailto:${profile.email}`} className="button button-primary">
            <MailIcon />
            Get in touch
          </a>
        )}
        <div className="flex items-center gap-1">
          <ExternalLink
            href={profile.github}
            className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-accent"
          >
            <GitHubIcon />
            <span className="sr-only">GitHub</span>
          </ExternalLink>
          <ExternalLink
            href={profile.linkedin}
            className="grid size-11 place-items-center rounded-full text-muted transition-colors hover:text-accent"
          >
            <LinkedInIcon />
            <span className="sr-only">LinkedIn</span>
          </ExternalLink>
          <ThemeToggle />
        </div>
      </div>
      </div>
    </header>
  );
}

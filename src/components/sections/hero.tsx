import { SessionSection } from "@/components/session/session-section";
import { Connector } from "@/components/ui/connector";
import { ResumeMenu } from "@/components/ui/resume-menu";
import { profile } from "@/content/profile";
import { availableResumes } from "@/lib/resumes";
import { messages } from "@/lib/session-messages";
import { BootStatus } from "./boot-status";

const words = profile.name.split(" ");

export function Hero() {
  return (
    <SessionSection
      id="top"
      message={messages.hero}
      labelledBy="hero-title"
    >
      <div className="boot" aria-hidden="true" />
      <div className="shell grid gap-x-12 pt-10 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1fr_22rem] lg:pt-0">
        <div className="self-center lg:py-16">
          <BootStatus />
          <h1
            id="hero-title"
            className="mt-7 text-[18.500vw] leading-[0.92] sm:text-[7rem] lg:text-[clamp(7rem,10vw,9.500rem)]"
          >
            <span className="sr-only">{profile.name}</span>
            {words.map((word, wordIndex) => (
              <span key={word} aria-hidden="true" className="block">
                {[...word].map((letter, index) => (
                  <span
                    key={index}
                    className="type inline-block"
                    style={
                      {
                        "--i": index + (wordIndex ? words[0].length : 0),
                      } as React.CSSProperties
                    }
                  >
                    {letter}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-[36ch] text-xl font-medium text-balance sm:text-2xl">
            {profile.headline}
          </p>
          <p className="mt-2 text-muted">
            {profile.location}, {profile.openTo.toLowerCase()}
          </p>
          <div className="hero-late relative z-10 mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="button button-charge">
              See projects
            </a>
            <a href="#contact" className="button">
              Contact me
            </a>
            <ResumeMenu resumes={availableResumes} />
          </div>
        </div>
        <div className="flex flex-col items-center pt-12 lg:pt-0">
          <div className="hidden lg:block lg:flex-1" />
          <Connector className="relative z-10 w-52 sm:w-64 lg:w-full lg:max-w-[20rem]" />
          <CableRun className="-mt-2 min-h-20 flex-1" />
        </div>
      </div>
    </SessionSection>
  );
}

/** A straight length of cable with current moving down it. */
export function CableRun({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`relative w-3.5 overflow-hidden border-x-2 border-line bg-panel ${className}`}
    >
      <span className="current absolute inset-x-0 -top-12 bottom-0 mx-auto w-[3px]" />
    </div>
  );
}

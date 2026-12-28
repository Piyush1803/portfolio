import { SessionSection } from "@/components/session/session-section";
import { Mark } from "@/components/ui/icons";
import { StepTag } from "@/components/ui/section-header";
import {
  certifications,
  education,
  profile,
  quickFacts,
  sections,
} from "@/content/profile";
import { messages } from "@/lib/session-messages";
import { CableRun } from "./hero";

const delay = (index: number) => ({ "--i": index }) as React.CSSProperties;

export function About() {
  return (
    <SessionSection id="about" message={messages.about} labelledBy="about-title">
      <div className="shell grid gap-x-12 gap-y-14 pb-24 lg:grid-cols-[1fr_22rem] lg:pb-36">
        <div className="flex flex-col items-center lg:order-last">
          <CableRun className="h-16 lg:h-28" />
          <CardReader />
        </div>
        <div className="lg:pt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="about-title" className="text-[2.75rem] sm:text-6xl lg:text-7xl">
              {sections.about.title}
            </h2>
            <StepTag step={messages.about.step} />
          </div>
          <p className="authorized mt-8 max-w-[58ch] text-lg sm:text-xl" style={delay(0)}>
            {profile.summary}
          </p>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-4">
            {quickFacts.map(({ label, value }, index) => (
              <div key={label} className="authorized" style={delay(index + 1)}>
                <dt className="text-sm text-muted">{label}</dt>
                <dd className="mt-1 text-lg leading-snug font-medium">{value}</dd>
              </div>
            ))}
          </dl>
          <dl className="mt-10 grid gap-x-6 gap-y-6 border-t border-line pt-6 sm:grid-cols-2">
            <div className="authorized" style={delay(5)}>
              <dt className="text-sm text-muted">Education</dt>
              <dd className="mt-1">
                <span className="block text-lg leading-snug font-medium">
                  {education.degree}
                </span>
                <span className="mt-1 block text-muted">
                  {education.school}
                  <br />
                  {education.dates}, {education.grade}
                </span>
              </dd>
            </div>
            <div className="authorized" style={delay(6)}>
              <dt className="text-sm text-muted">Certification</dt>
              {certifications.map((name) => (
                <dd key={name} className="mt-1 text-lg leading-snug font-medium">
                  {name}
                </dd>
              ))}
            </div>
          </dl>
        </div>
      </div>
    </SessionSection>
  );
}

/** The RFID tap: rings spread from the reader, then the tag is accepted. */
function CardReader() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full max-w-[22rem] rounded-2xl border border-line bg-panel p-6"
    >
      <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-lg border border-line bg-ground">
        {[0, 1, 2].map((ring) => (
          <span
            key={ring}
            style={delay(ring)}
            className="ripple absolute aspect-square w-[115%] rounded-full border-2 border-charge-ink"
          />
        ))}
        <div className="relative flex aspect-[1.586] w-3/5 flex-col justify-between rounded-md border border-line bg-raise p-3">
          <span className="text-charge-ink">
            <Mark size={26} />
          </span>
          <span className="font-mono text-xs leading-tight">{profile.name}</span>
        </div>
      </div>
      <p className="mt-5 flex items-center gap-2.5 font-mono text-sm">
        <span className="step-light size-2.5 rounded-full" />
        <span className="authorized">idTag accepted</span>
      </p>
    </div>
  );
}

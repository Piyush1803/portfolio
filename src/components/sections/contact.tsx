import { SessionSection } from "@/components/session/session-section";
import { CopyButton } from "@/components/ui/copy-button";
import { ExternalLink } from "@/components/ui/external-link";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";
import { ResumeMenu } from "@/components/ui/resume-menu";
import { StepTag } from "@/components/ui/section-header";
import { profile, sections } from "@/content/profile";
import { availableResumes } from "@/lib/resumes";
import { messages } from "@/lib/session-messages";
import { VisitMeter } from "./visit-meter";

const big = "w-full min-h-16 text-lg";

const receipt = [
  { label: "Charge point", value: profile.name },
  { label: "Model", value: profile.jobTitle },
  { label: "Experience", value: profile.experienceShort },
  { label: "Availability", value: profile.availability },
  { label: "Location", value: `${profile.location}, ${profile.openTo.toLowerCase()}` },
];

export function Contact() {
  return (
    <SessionSection
      id="contact"
      message={messages.contact}
      labelledBy="contact-title"
      className="pt-24 pb-16 lg:pt-36 lg:pb-24"
    >
      <div className="shell grid gap-14 lg:grid-cols-[24rem_1fr] lg:gap-20">
        <Receipt />
        <div className="max-lg:order-first">
          <h2
            id="contact-title"
            className="text-[2.75rem] sm:text-6xl lg:text-[clamp(4.500rem,7vw,6rem)]"
          >
            {sections.contact.title}
          </h2>
          <p className="mt-5 text-xl font-medium sm:text-2xl">
            {profile.experienceShort} experience · {profile.availability}
          </p>
          <p className="mt-2 text-lg text-muted">{sections.contact.intro}</p>
          <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
            <a
              href={`mailto:${profile.email}`}
              className={`button button-charge sm:col-span-2 ${big}`}
            >
              <MailIcon />
              Email me
            </a>
            <ExternalLink href={profile.linkedin} className={`button ${big}`}>
              <LinkedInIcon />
              LinkedIn
            </ExternalLink>
            <ExternalLink href={profile.github} className={`button ${big}`}>
              <GitHubIcon />
              GitHub
            </ExternalLink>
            {availableResumes.length > 0 && (
              <div className="sm:col-span-2">
                <ResumeMenu resumes={availableResumes} className={big} />
              </div>
            )}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="font-mono text-sm break-all sm:text-base">{profile.email}</p>
            <CopyButton value={profile.email} label="Email address" />
          </div>
        </div>
      </div>
    </SessionSection>
  );
}

function Receipt() {
  return (
    <div className="self-start">
      <div className="rounded-t-xl border border-b-0 border-line bg-panel px-6 pt-6 pb-8">
        <StepTag step={messages.contact.step} />
        <div className="mt-6 flex items-center" aria-hidden="true">
          <div className="h-20 flex-1 rounded-lg border-[3px] border-ink p-1.5">
            <div className="receipt-fill grid h-full origin-left place-items-center rounded-[3px] bg-charge">
              <span className="font-mono text-2xl font-medium text-on-charge">100%</span>
            </div>
          </div>
          <div className="h-8 w-2 rounded-r bg-ink" />
        </div>
        <dl className="mt-7 space-y-3 border-t border-dashed border-line pt-6 text-[0.9375rem]">
          {receipt.map(({ label, value }) => (
            <div key={label} className="flex justify-between gap-6">
              <dt className="text-muted">{label}</dt>
              <dd className="text-right font-medium">{value}</dd>
            </div>
          ))}
          <div
            aria-hidden="true"
            className="flex justify-between gap-6 border-t border-dashed border-line pt-3"
          >
            <dt className="text-muted">Your visit (simulated)</dt>
            <dd className="text-right font-mono text-sm tabular-nums">
              <VisitMeter />
            </dd>
          </div>
        </dl>
      </div>
      {/* Torn paper edge */}
      <svg className="block h-3 w-full" aria-hidden="true">
        <defs>
          <pattern id="tear" width="16" height="12" patternUnits="userSpaceOnUse">
            <path d="M0 0 8 10 16 0" fill="var(--panel)" stroke="var(--line)" />
          </pattern>
        </defs>
        <rect width="100%" height="12" fill="url(#tear)" />
      </svg>
    </div>
  );
}

import { CopyButton } from "@/components/ui/copy-button";
import { ExternalLink } from "@/components/ui/external-link";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { ResumeMenu } from "@/components/ui/resume-menu";
import { profile, sections } from "@/content/profile";
import { availableResumes } from "@/lib/resumes";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Contact() {
  return (
    <Section id="contact" title="Contact">
      <Reveal>
        <p className="font-serif text-5xl leading-[1.05] tracking-tight text-balance text-foreground sm:text-6xl">
          {sections.contact.title.replace("'", "\u2019")}
          <span className="text-accent">.</span>
        </p>
        <p className="mt-5 max-w-md leading-relaxed text-pretty text-muted">
          {sections.contact.intro}
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block font-serif text-2xl break-all text-foreground underline decoration-line decoration-1 underline-offset-8 transition-colors duration-300 hover:text-accent hover:decoration-accent sm:text-3xl"
        >
          {profile.email}
        </a>

        <div className="no-print mt-8 flex flex-wrap gap-3">
          <CopyButton value={profile.email} label="Email" />
          <ExternalLink href={profile.linkedin} className="button">
            <LinkedInIcon />
            LinkedIn
          </ExternalLink>
          <ExternalLink href={profile.github} className="button">
            <GitHubIcon />
            GitHub
          </ExternalLink>
          <ResumeMenu resumes={availableResumes} />
        </div>
      </Reveal>
    </Section>
  );
}

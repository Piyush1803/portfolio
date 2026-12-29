import { certifications, education, profile, quickFacts, sections } from "@/content/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";
import { Story } from "./story";

export function About() {
  return (
    <Section id="about" title={sections.about.title}>
      <Reveal>
        <p className="max-w-xl text-lg leading-relaxed text-pretty text-muted">{profile.summary}</p>
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {quickFacts.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse gap-1 bg-background p-5">
              <dt className="eyebrow">{label}</dt>
              <dd className="font-serif text-xl text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:gap-12">
          <div className="flex flex-col gap-1">
            <p className="eyebrow">Education</p>
            <p className="font-serif text-lg text-foreground">{education.degree}</p>
            <p className="text-sm leading-relaxed text-muted">
              {education.school} &middot; {education.dates} &middot; {education.grade}
            </p>
          </div>
          {certifications.length > 0 ? (
            <div className="flex flex-col gap-1">
              <p className="eyebrow">Certified</p>
              <ul className="flex flex-col gap-1">
                {certifications.map((name) => (
                  <li key={name} className="font-serif text-lg text-foreground">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </Reveal>

      <Story />
    </Section>
  );
}

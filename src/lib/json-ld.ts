import { isReady } from "@/content/links";
import {
  certifications,
  education,
  flags,
  jobs,
  profile,
  skillGroups,
  studio,
} from "@/content/profile";
import { siteUrl } from "./site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: profile.jobTitle,
  description: profile.summary,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: profile.location, addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: jobs[0].company },
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  hasCredential: certifications.map((name) => ({
    "@type": "EducationalOccupationalCredential",
    name,
  })),
  knowsAbout: skillGroups.flatMap((group) => group.items),
  sameAs: [
    profile.linkedin,
    profile.github,
    ...(flags.showStudio && isReady(studio.url) ? [studio.url] : []),
  ],
};

export const personJsonLd = JSON.stringify(person).replace(/</g, "\\u003c");

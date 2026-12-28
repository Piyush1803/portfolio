import { Suspense } from "react";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { OpenSource } from "@/components/sections/open-source";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { Studio } from "@/components/sections/studio";
import { profile } from "@/content/profile";
import { personJsonLd } from "@/lib/json-ld";

const belowTheFold = [
  About,
  Experience,
  Skills,
  Projects,
  OpenSource,
  Studio,
  Contact,
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />
      <main id="main" tabIndex={-1}>
        <Hero />
        {/* Each boundary hydrates as its own task, which keeps slow phones responsive. */}
        {belowTheFold.map((Section, index) => (
          <Suspense key={index}>
            <Section />
          </Suspense>
        ))}
      </main>
      <footer className="border-t border-line">
        <div className="shell space-y-1 pt-8 pb-24 text-sm text-muted">
          <p>
            {profile.name}, {profile.location}
          </p>
          <p>The charging session is simulated. The work is real.</p>
        </div>
      </footer>
    </>
  );
}

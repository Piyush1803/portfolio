import { About } from "@/components/resume/about";
import { Contact } from "@/components/resume/contact";
import { Elsewhere } from "@/components/resume/elsewhere";
import { Experience } from "@/components/resume/experience";
import { Intro } from "@/components/resume/intro";
import { OpenSource } from "@/components/resume/open-source";
import { Projects } from "@/components/resume/projects";
import { ScrollProgress } from "@/components/resume/scroll-progress";
import { Skills } from "@/components/resume/skills";
import { Spotlight } from "@/components/resume/spotlight";
import { profile } from "@/content/profile";
import { personJsonLd } from "@/lib/json-ld";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: personJsonLd }}
      />
      <ScrollProgress />
      <Spotlight />
      <div className="relative mx-auto flex min-h-dvh max-w-6xl flex-col px-6 sm:px-10 lg:flex-row lg:gap-16 lg:px-12">
        <Intro />
        <main id="main" tabIndex={-1} className="flex flex-col gap-24 pb-16 lg:w-[56%] lg:py-24">
          <About />
          <Experience />
          <Projects />
          <OpenSource />
          <Skills />
          <Elsewhere />
          <Contact />
          <footer className="border-t border-line pt-8 text-sm leading-relaxed text-muted">
            <p>
              {profile.name} &middot; {profile.location}
            </p>
            <p>Designed and built by hand. Prints cleanly as a resume.</p>
          </footer>
        </main>
      </div>
    </>
  );
}

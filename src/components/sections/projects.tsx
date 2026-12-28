import { SessionSection } from "@/components/session/session-section";
import { SectionHeader } from "@/components/ui/section-header";
import { sections, visibleProjects } from "@/content/profile";
import { messages } from "@/lib/session-messages";
import { ProjectGrid } from "./project-grid";

export function Projects() {
  return (
    <SessionSection
      id="projects"
      message={messages.projects}
      labelledBy="projects-title"
      className="py-24 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          id="projects-title"
          {...sections.projects}
          step={`${messages.projects.step}: ${messages.projects.request.status}`}
        />
        <ProjectGrid projects={visibleProjects} />
      </div>
    </SessionSection>
  );
}

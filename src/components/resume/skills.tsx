import { sections, skillGroups, visibleProjects } from "@/content/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";
import { SkillsExplorer } from "./skills-explorer";

const normalize = (value: string) => value.toLowerCase().replace(/\s+/g, "");

function buildUsage() {
  const usage: Record<string, string[]> = {};
  for (const group of skillGroups) {
    for (const item of group.items) {
      const key = normalize(item);
      const names = visibleProjects
        .filter((project) =>
          project.stack.some((tech) => {
            const t = normalize(tech);
            return t === key || (t.startsWith(key) && /^\d/.test(t.slice(key.length)));
          }),
        )
        .map((project) => project.name);
      if (names.length > 0) usage[item] = names;
    }
  }
  return usage;
}

export function Skills() {
  return (
    <Section id="skills" title={sections.skills.title} intro={sections.skills.intro}>
      <Reveal>
        <SkillsExplorer groups={skillGroups} usage={buildUsage()} />
      </Reveal>
    </Section>
  );
}

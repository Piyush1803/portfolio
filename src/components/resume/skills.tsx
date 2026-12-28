import { sections, skillGroups } from "@/content/profile";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Skills() {
  return (
    <Section id="skills" title={sections.skills.title} intro={sections.skills.intro}>
      <Reveal>
        <dl className="flex flex-col border-t border-line">
          {skillGroups.map((group) => (
            <div
              key={group.name}
              className="grid gap-2 border-b border-line py-5 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
            >
              <dt className="eyebrow pt-0.5">{group.name}</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-2 gap-y-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line px-3 py-1 text-sm text-foreground transition-colors duration-300 hover:border-accent hover:text-accent"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}

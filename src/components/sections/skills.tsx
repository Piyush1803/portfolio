import { SessionSection } from "@/components/session/session-section";
import { SectionHeader } from "@/components/ui/section-header";
import { sections, skillGroups } from "@/content/profile";
import { messages } from "@/lib/session-messages";
import { EnergyMeter } from "./energy-meter";

/** Column spans on a 12-column panel, in the order of `skillGroups`. */
const spans = [
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-8",
  "lg:col-span-4",
  "lg:col-span-5",
  "lg:col-span-4",
  "lg:col-span-3",
];

export function Skills() {
  return (
    <SessionSection
      id="skills"
      message={messages.skills}
      labelledBy="skills-title"
      className="py-24 lg:py-36"
    >
      <div className="shell">
        <SectionHeader id="skills-title" {...sections.skills} step={messages.skills.step} />
        <div className="overflow-hidden rounded-2xl border border-line bg-line">
          <div className="bg-panel p-5 sm:p-7">
            <EnergyMeter />
          </div>
          <div className="mt-px grid gap-px sm:grid-cols-2 lg:grid-cols-12">
            {skillGroups.map((group, groupIndex) => (
              <div
                key={group.name}
                className={`bg-panel p-5 sm:p-7 ${groupIndex === skillGroups.length - 1 ? "sm:max-lg:col-span-2" : ""} ${spans[groupIndex] ?? "lg:col-span-4"}`}
              >
                <h3 className="flex items-baseline justify-between text-xl">
                  {group.name}
                  <span
                    aria-hidden="true"
                    className="font-mono text-sm font-medium tracking-normal text-muted"
                  >
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item, index) => (
                    <li
                      key={item}
                      className="chip chip-meter"
                      style={{ "--i": groupIndex * 3 + index } as React.CSSProperties}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SessionSection>
  );
}

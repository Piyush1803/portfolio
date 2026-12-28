import { SessionSection } from "@/components/session/session-section";
import { SectionHeader } from "@/components/ui/section-header";
import { jobs, sections } from "@/content/profile";
import { messages } from "@/lib/session-messages";
import { Cable, CountUp, Stop } from "./cable";

export function Experience() {
  return (
    <SessionSection
      id="experience"
      message={messages.experience}
      labelledBy="experience-title"
      className="py-24 lg:py-36"
    >
      <div className="shell">
        <SectionHeader
          id="experience-title"
          {...sections.experience}
          step={messages.experience.step}
        />
        <Cable>
          <ol>
            {jobs.map((job, index) => (
              <Stop key={job.company} index={index}>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl">{job.company}</h3>
                <p className="mt-2 text-lg font-medium">
                  {job.role}
                  {job.context && `, ${job.context}`}
                </p>
                <p className="mt-1 text-muted">
                  {job.start} to {job.end}, {job.place}
                </p>
                <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-5">
                  {job.metrics.map((metric) => (
                    <div key={metric.label} className="flex flex-col-reverse justify-end">
                      <dt className="max-w-[20ch] text-sm leading-snug text-muted">
                        {metric.label}
                      </dt>
                      <dd className="font-mono text-4xl font-medium tracking-tight tabular-nums transition-colors duration-200 group-data-[lit=true]/stop:text-charge-ink sm:text-5xl">
                        <CountUp
                          value={metric.value}
                          prefix={metric.prefix}
                          suffix={metric.suffix}
                        />
                      </dd>
                    </div>
                  ))}
                </dl>
                <ul className="mt-7 max-w-[68ch] space-y-3">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-0.5 before:w-2.5 before:bg-line"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </Stop>
            ))}
          </ol>
        </Cable>
      </div>
    </SessionSection>
  );
}

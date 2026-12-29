import { jobs, sections } from "@/content/profile";
import { CountUp } from "./count-up";
import { Reveal } from "./reveal";
import { Section } from "./section";

export function Experience() {
  return (
    <Section id="experience" title={sections.experience.title} intro={sections.experience.intro}>
      <ol className="group/list flex flex-col gap-2">
        {jobs.map((job, index) => (
          <li key={job.company}>
            <Reveal delay={index * 0.05}>
              <article className="-mx-5 grid gap-3 rounded-2xl p-5 transition duration-500 ease-calm hover:bg-surface sm:grid-cols-[8.5rem_1fr] sm:gap-6 lg:group-hover/list:opacity-50 lg:hover:opacity-100!">
                <p className="eyebrow pt-1.5 tabular-nums">
                  {job.start} &ndash; {job.end}
                </p>
                <div>
                  <h3 className="font-serif text-xl leading-snug text-foreground">
                    {job.role}
                    <span className="text-muted"> at </span>
                    <span className="text-accent">{job.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{job.place}</p>

                  <ul className="mt-4 flex flex-col gap-2.5">
                    {job.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-[15px] leading-relaxed text-pretty text-muted"
                      >
                        <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-line" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  {job.metrics.length > 0 ? (
                    <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-4 border-t border-line pt-5">
                      {job.metrics.map((metric) => (
                        <div key={metric.label} className="flex flex-col-reverse">
                          <dt className="text-xs leading-relaxed text-muted">{metric.label}</dt>
                          <dd className="font-serif text-3xl leading-none text-foreground tabular-nums">
                            {metric.prefix}
                            <CountUp value={metric.value} />
                            <span className="text-accent">{metric.suffix}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}

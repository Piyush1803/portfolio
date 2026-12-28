/**
 * Heading on the left, the section's OCPP step on the right. The light beside
 * the step is amber until the section is reached, then lime.
 */
export function SectionHeader({
  id,
  title,
  intro,
  step,
}: {
  id: string;
  title: string;
  intro?: string;
  step: string;
}) {
  return (
    <header className="mb-12 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 lg:mb-16">
      <div>
        <h2 id={id} className="text-[2.75rem] sm:text-6xl lg:text-7xl">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[52ch] text-lg text-balance text-muted">{intro}</p>}
      </div>
      <StepTag step={step} />
    </header>
  );
}

export function StepTag({ step }: { step: string }) {
  return (
    <p className="flex items-center gap-2.5 font-mono text-sm text-muted">
      <span aria-hidden="true" className="step-light size-2.5 rounded-full" />
      <span className="sr-only">Charging session step: </span>
      {step}
    </p>
  );
}

export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="scroll-mt-4 lg:scroll-mt-24">
      <div className="sticky top-0 z-10 -mx-6 bg-background/85 px-6 py-4 backdrop-blur-md sm:-mx-10 sm:px-10 lg:static lg:mx-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <h2 id={headingId} className="eyebrow text-foreground">
          {title}
        </h2>
      </div>
      {intro ? (
        <p className="mt-3 max-w-xl font-serif text-2xl leading-snug text-pretty text-foreground lg:mt-4">
          {intro}
        </p>
      ) : null}
      <div className="mt-8">{children}</div>
    </section>
  );
}

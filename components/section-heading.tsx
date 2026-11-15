type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 space-y-4 md:mb-14">
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-7 bg-primary/70" /> {eyebrow}
      </p>
      <h2 className="max-w-4xl text-3xl font-semibold leading-tight tracking-[-0.025em] md:text-5xl">{title}</h2>
      {description ? <p className="max-w-2xl text-sm leading-7 text-muted-foreground md:text-base">{description}</p> : null}
    </div>
  );
}

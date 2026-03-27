type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy: string;
};

export function SectionHeading({ eyebrow, title, copy }: SectionHeadingProps) {
  return (
    <header className="max-w-2xl">
      <p className="mb-4 text-xs uppercase tracking-[0.24em] text-[var(--ink-soft)]">{eyebrow}</p>
      <h2 className="focus-line pb-5 font-[var(--font-playfair)] text-3xl leading-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      <p className="mt-6 text-base leading-relaxed text-[var(--ink-soft)] sm:text-lg">{copy}</p>
    </header>
  );
}

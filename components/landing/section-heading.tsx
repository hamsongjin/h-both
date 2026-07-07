type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "inverse";
  titleId?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  titleId,
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  const isInverse = tone === "inverse";
  const eyebrowColor = isInverse ? "text-white/72" : "text-[var(--color-primary)]";
  const titleColor = isInverse ? "text-white" : "text-[var(--color-text-strong)]";
  const descriptionColor = isInverse ? "text-white/78" : "text-[var(--color-text-body)]";

  return (
    <div className={`w-full min-w-0 max-w-[44rem] ${alignment}`}>
      <p className={`text-[0.75rem] font-semibold tracking-[0.18em] uppercase ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 break-all text-[2rem] font-bold leading-[1.18] tracking-[-0.04em] md:break-normal md:text-[2.25rem] ${titleColor}`}
        id={titleId}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-4 break-all text-[1rem] md:break-normal leading-[1.8] md:text-[1.125rem] ${descriptionColor}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

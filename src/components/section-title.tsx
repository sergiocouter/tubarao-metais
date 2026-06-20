type SectionTitleProps = {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
};

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionTitleProps) {
  const alignmentClass =
    align === "center"
      ? "mx-auto items-center text-center"
      : "items-start text-left";

  return (
    <div className={`flex max-w-3xl flex-col gap-4 ${alignmentClass}`}>
      <span className="inline-flex rounded-full border border-brand-red/15 bg-brand-red/8 px-4 py-1 text-sm font-semibold uppercase tracking-[0.18em] text-brand-red">
        {eyebrow}
      </span>
      <h2 className="text-3xl font-black tracking-tight text-brand-black sm:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-8 text-brand-muted sm:text-lg">{description}</p>
    </div>
  );
}

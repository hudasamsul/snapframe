interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <div className="mb-4 inline-flex items-center gap-2">
          <span className="size-1.5 rounded-full bg-white" />
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-zinc-500">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-7 text-zinc-500 sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}

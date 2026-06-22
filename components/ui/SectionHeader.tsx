interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  light = false,
  align = "center",
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = light ? "text-white" : "text-brand";
  const descColor = light ? "text-white/80" : "text-brand/80";
  const eyebrowColor = light ? "text-white/70" : "text-blue";

  return (
    <div className={`mb-8 lg:mb-12 max-w-3xl ${alignClass}`}>
      <p
        className={`font-gotham-medium ${eyebrowColor} text-xs sm:text-sm uppercase tracking-wide mb-2`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-gotham-black ${titleColor} text-xl sm:text-2xl lg:text-3xl leading-tight mb-3`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`font-gotham-book ${descColor} text-sm sm:text-base lg:text-lg leading-relaxed`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

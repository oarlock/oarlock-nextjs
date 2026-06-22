interface SectionDividerProps {
  label: string;
  className?: string;
  light?: boolean;
}

export function SectionDivider({
  label,
  className = "",
  light = false,
}: SectionDividerProps) {
  const lineColor = light ? "bg-white/40" : "bg-blue/40";
  const dotColor = light ? "bg-white" : "bg-blue";
  const textColor = light ? "text-white" : "text-brand";

  return (
    <div className={`relative py-6 sm:py-8 ${className}`}>
      <div className="flex items-center gap-3">
        <div className={`hidden sm:block flex-1 h-px ${lineColor}`} />
        <div className={`w-3 h-3 rounded-full ${dotColor} shrink-0`} />
        <h2
          className={`font-gotham-black ${textColor} text-lg sm:text-xl lg:text-2xl whitespace-nowrap`}
        >
          {label}
        </h2>
        <div className={`flex-1 h-px ${lineColor}`} />
      </div>
    </div>
  );
}

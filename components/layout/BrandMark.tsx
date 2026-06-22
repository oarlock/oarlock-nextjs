import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";

interface BrandMarkProps {
  variant?: "nav" | "footer";
}

export function BrandMark({ variant = "nav" }: BrandMarkProps) {
  const isNav = variant === "nav";

  return (
    <Link
      href="/"
      className={`flex items-center shrink-0 group ${
        isNav ? "gap-3 mr-2" : "gap-4 mb-5"
      }`}
    >
      {isNav ? (
        <Image
          src="/icons/Oarlock_logo.png"
          alt={`${brand.name} logo`}
          width={72}
          height={72}
          className="h-[72px] w-[72px] object-contain"
          priority
        />
      ) : (
        <span className="inline-flex items-center justify-center bg-white rounded-xl p-3 shadow-sm shrink-0">
          <Image
            src="/icons/Oarlock_logo.png"
            alt={`${brand.name} logo`}
            width={56}
            height={56}
            className="h-12 w-12 object-contain"
          />
        </span>
      )}

      <div className="min-w-0">
        <span
          className={`block font-gotham-black leading-tight ${
            isNav
              ? "text-brand text-xl lg:text-2xl group-hover:text-blue transition-colors"
              : "text-white text-2xl"
          }`}
        >
          {brand.name}
        </span>
        <span
          className={`block font-gotham-book leading-snug ${
            isNav
              ? "text-[#7a7a7a] text-[11px] sm:text-xs mt-0.5 hidden sm:block"
              : "text-white/75 text-sm mt-1"
          }`}
        >
          {brand.descriptor}
        </span>
      </div>
    </Link>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  isActive?: boolean;
}

export function ServiceCard({
  icon,
  title,
  description,
  isActive = false,
}: ServiceCardProps) {
  const [active, setActive] = useState(isActive);

  return (
    <div
      className={`card-service ${active ? "active" : ""}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onTouchStart={() => setActive(true)}
    >
      <div className="p-5 sm:p-6 text-center min-h-[220px] sm:min-h-[260px] flex flex-col">
        <Image
          src={icon}
          alt={title}
          width={64}
          height={64}
          className="mx-auto mb-3 sm:mb-4 w-12 h-12 sm:w-16 sm:h-16"
        />
        <h5 className="font-gotham-black text-brand text-base sm:text-lg mb-3 sm:mb-4">
          {title}
        </h5>
        <p className="font-gotham-book text-brand text-sm sm:text-base whitespace-pre-line leading-relaxed flex-1">
          {description}
        </p>
      </div>
      <div className="card-footer">
        <button type="button" className="btn-brand-full text-base">
          Get A Free Quote
        </button>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const slides = [
  {
    image: "/images/project_one.png",
    title: "Are you an Entrepreneur?\nWe're the MVP you need",
    description:
      "We build bespoke MVPs with AI built in from day one — custom chatbots, intelligent features, and a polished UI. From idea to launched product, we handle design, development, deployment, and everything in between.",
  },
];

export function Entrepreneur() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-green py-10 sm:py-14 lg:py-20 bg-oval-white-circle">
      <div className="site-container">
        <div className="flex gap-2 mb-6 sm:mb-8 lg:ml-[23%]">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`carousel-dot-white ${
                activeIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {slides.map((slide, index) => (
              <div key={index} className="w-full shrink-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                  <div>
                    <Image
                      src={slide.image}
                      alt="Entrepreneur MVP"
                      width={520}
                      height={420}
                      className="w-full h-auto"
                    />
                  </div>
                  <div>
                    <h3 className="font-gotham-black text-white text-xl sm:text-2xl lg:text-[32px] mb-4 sm:mb-6 leading-tight whitespace-pre-line">
                      {slide.title}
                    </h3>
                    <p className="font-gotham-book text-white text-sm sm:text-base mb-6 sm:mb-8 leading-relaxed">
                      {slide.description}
                    </p>
                    <Link href="/contact" className="btn-brand-green w-full sm:w-auto">
                      Get A Free Quote
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

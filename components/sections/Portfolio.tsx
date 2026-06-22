"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const portfolioItems = [
  {
    title: "Ideas Turned Into Reality",
    description:
      "Through excellent and regular communication, we ensure that the products and services embody the idea with which the clients approach us and help them grow, both, from 0 to 1 and 1 to N.",
    image: "/images/project_one.png",
  },
  {
    title: "AI-Powered Products We've Built",
    description:
      "From MVPs with embedded chatbots to enterprise platforms with custom AI agents — we deliver products that are intelligent, scalable, and ready for real users.",
    image: "/images/project_one.png",
  },
];

export function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-white py-10 sm:py-14 lg:py-20">
      <div className="site-container">
        <SectionHeader
          eyebrow="Our Work"
          title="Ideas turned into reality"
          description="See how we've helped clients go from concept to launched product — with design, development, and AI built in."
          align="left"
        />

        <div className="flex gap-2 mb-6 sm:mb-8">
          {portfolioItems.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`carousel-dot ${activeIndex === index ? "active" : ""}`}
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
            {portfolioItems.map((item, index) => (
              <div key={index} className="w-full shrink-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center">
                  <div className="order-2 lg:order-1">
                    <h3 className="font-gotham-black text-brand text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4">
                      {item.title}
                    </h3>
                    <p className="font-gotham-book text-brand text-sm sm:text-base mb-5 sm:mb-6 leading-relaxed">
                      {item.description}
                    </p>
                    <Link href="/case-studies" className="btn-brand w-full sm:w-auto">
                      View Case Studies
                    </Link>
                  </div>
                  <div className="order-1 lg:order-2 bg-oval-blue py-2 sm:py-4">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={520}
                      height={420}
                      className="w-full h-auto"
                    />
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

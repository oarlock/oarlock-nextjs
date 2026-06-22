"use client";

import { TestimonialCard } from "@/components/ui/TestimonialCard";
import Image from "next/image";
import { useState } from "react";
import { testimonials } from "@/lib/home-data";

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <section className="bg-[#f4f7fb] py-12 lg:py-20 pb-24">
      <div className="site-container">
        <div className="text-center mb-10">
          <p className="font-gotham-medium text-blue text-sm uppercase tracking-wide mb-2">
            Testimonials
          </p>
          <h2 className="font-gotham-black text-brand text-2xl lg:text-3xl">
            What Our Clients Say
          </h2>
        </div>

        <div className="relative">
          <div className="flex justify-center gap-2 mb-10">
            {testimonials.map((_, index) => (
              <button
                key={index}
                type="button"
                className={`carousel-dot ${activeIndex === index ? "active" : ""}`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:block z-20"
            aria-label="Previous testimonial"
          >
            <Image src="/icons/left.png" alt="Previous" width={36} height={36} />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:block z-20"
            aria-label="Next testimonial"
          >
            <Image src="/icons/right.png" alt="Next" width={36} height={36} />
          </button>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="w-full shrink-0">
                  <TestimonialCard
                    quote={testimonial.quote}
                    author={testimonial.author}
                    role={testimonial.role}
                    avatar={testimonial.avatar}
                    avatarType={testimonial.avatarType}
                    company={testimonial.company}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

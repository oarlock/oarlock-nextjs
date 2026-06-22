"use client";

import { ServiceCard } from "@/components/ui/ServiceCard";
import { services } from "@/lib/home-data";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function Services() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-16" id="services">
      <div className="site-container">
        <SectionHeader
          eyebrow="Our Services"
          title="Everything you need to build and launch a modern product"
          description="Design, development, AI, deployment, and marketing — delivered by one team that understands your product end to end."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              isActive={service.isActive}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

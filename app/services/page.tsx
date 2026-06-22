import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AISolutions } from "@/components/sections/AISolutions";
import { Services } from "@/components/sections/Services";
import { FullStackDelivery } from "@/components/sections/FullStackDelivery";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { CTABanner } from "@/components/sections/CTABanner";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Services | ${brand.name}`,
  description:
    "AI agents, chatbots, web & mobile development, cloud deployment, and full IT services from Oarlock.",
};

export default function ServicesPage() {
  return (
    <div className="flex flex-col bg-white">
      <PageHero
        eyebrow="Services"
        title="Everything you need to build, launch, and scale"
        description="From AI agents and custom chatbots to full-stack development and cloud deployment — one team handles it all."
      />
      <AISolutions />
      <Services />
      <FullStackDelivery />
      <ProcessSteps />
      <CTABanner />
    </div>
  );
}

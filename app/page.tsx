import { Hero } from "@/components/sections/Hero";
import { CompanyHighlights } from "@/components/sections/CompanyHighlights";
import { AISolutions } from "@/components/sections/AISolutions";
import { IdeaToProduct } from "@/components/sections/IdeaToProduct";
import { Services } from "@/components/sections/Services";
import { FullStackDelivery } from "@/components/sections/FullStackDelivery";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Portfolio } from "@/components/sections/Portfolio";
import { Entrepreneur } from "@/components/sections/Entrepreneur";
import { CTABanner } from "@/components/sections/CTABanner";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col bg-white">
      <Hero />
      <CompanyHighlights />
      <AISolutions />
      <IdeaToProduct />
      <Services />
      <FullStackDelivery />
      <ProcessSteps />
      <Portfolio />
      <Entrepreneur />
      <CTABanner />
      <Testimonials />
    </div>
  );
}

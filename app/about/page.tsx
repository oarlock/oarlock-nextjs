import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FounderCard } from "@/components/ui/FounderCard";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { WeFocusBanner } from "@/components/sections/WeFocusBanner";
import { aboutStory, founders } from "@/lib/about-data";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `About Us | ${brand.name}`,
  description:
    "Meet Oarlock co-founders Abhishek Arora and Amit Singh — building AI-powered products and full-stack solutions.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col bg-white">
      <PageHero
        eyebrow="About Oarlock"
        title={aboutStory.title}
        description={aboutStory.intro}
      />

      {/* Story with half-brand card — original HTML style */}
      <section className="bg-half-brand py-10 sm:py-14 lg:py-16">
        <div className="site-container">
          <div className="flex justify-center">
            <div className="bg-white rounded-xl card-shadow p-6 sm:p-8 lg:p-10 max-w-3xl w-full">
              <h2 className="font-gotham-black text-brand text-xl sm:text-2xl mb-4">
                How It All Started
              </h2>
              <p className="font-gotham-book text-brand text-base leading-relaxed mb-8">
                {aboutStory.origin}
              </p>
              <Link href="/case-studies" className="btn-brand w-full sm:w-auto">
                See Our Work
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Founders with photos */}
      <section className="site-container py-10 sm:py-14 lg:py-16">
        <SectionHeader
          eyebrow="Leadership"
          title="Meet our co-founders"
          description="Abhishek drives business strategy and client success. Amit leads technology, AI engineering, and product architecture — together they built Oarlock from the ground up."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {founders.map((founder) => (
            <FounderCard
              key={founder.name}
              name={founder.name}
              role={founder.role}
              bio={founder.bio}
              image={founder.image}
            />
          ))}
        </div>
      </section>

      {/* Tech prowess section */}
      <section className="landing-section-alt py-10 sm:py-14 lg:py-16">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <SectionHeader
                eyebrow="Technology"
                title="Where tech prowess meets brainpower"
                description="From UI/UX design to full-stack development with React, Node.js, and cloud infrastructure — plus AI agents, chatbots, and orchestration layers built in-house."
                align="left"
              />
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/services" className="btn-brand w-full sm:w-auto text-center">
                  Our Services
                </Link>
                <Link
                  href="/products"
                  className="btn-outline-brand w-full sm:w-auto text-center"
                >
                  Our Products
                </Link>
              </div>
            </div>
            <div>
              <Image
                src="/images/about_us_brainpower.png"
                alt="Technology at Oarlock"
                width={500}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <ProcessSteps />
      <WeFocusBanner />
    </div>
  );
}

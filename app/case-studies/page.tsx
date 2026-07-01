import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { caseStudies } from "@/lib/case-studies-data";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Case Studies | ${brand.name}`,
  description:
    "Explore client projects and case studies — from AI-powered MVPs to hospitality platforms and full product builds.",
};

export default function CaseStudiesPage() {
  return (
    <div className="flex flex-col bg-white">
      <PageHero
        eyebrow="Case Studies"
        title="Enterprise platforms we've engineered"
        description="Real work, real results — from AI-powered modernization and secure fintech platforms to enterprise security, engineering leadership, and high-performance analytics."
      />

      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {caseStudies.map((study) => (
            <Link
              key={study.slug}
              href={`/case-studies/${study.slug}`}
              className="group bg-white rounded-xl border border-[#e6ebf3] overflow-hidden hover:shadow-lg hover:border-blue/20 transition-all"
            >
              <div className="bg-oval-blue p-4 h-48 flex items-center justify-center overflow-hidden">
                <Image
                  src={study.image}
                  alt={study.title}
                  width={320}
                  height={200}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  unoptimized
                />
              </div>
              <div className="p-5 sm:p-6">
                {study.featured && (
                  <span className="inline-block font-gotham-medium text-green text-xs uppercase tracking-wide mb-2">
                    Featured
                  </span>
                )}
                <p className="font-gotham-book text-brand/60 text-xs mb-1">
                  {study.industry}
                </p>
                <h2 className="font-gotham-black text-brand text-base sm:text-lg mb-2 group-hover:text-blue transition-colors">
                  {study.title}
                </h2>
                <p className="font-gotham-book text-brand/75 text-sm leading-relaxed mb-4 line-clamp-2">
                  {study.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {study.services.slice(0, 3).map((service) => (
                    <span
                      key={service}
                      className="text-xs font-gotham-medium text-brand bg-[#eef3ff] px-2.5 py-1 rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

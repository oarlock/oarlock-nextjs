import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/case-studies-data";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { FeatureBlock } from "@/components/ui/FeatureBlock";

interface CaseStudyHeroProps {
  study: CaseStudy;
}

export function CaseStudyHero({ study }: CaseStudyHeroProps) {
  return (
    <>
      {/* Landing-style top hero */}
      <section className="site-container py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            {study.heroEyebrow && (
              <p className="font-gotham-medium text-blue text-xs sm:text-sm uppercase tracking-wide mb-3">
                {study.heroEyebrow}
              </p>
            )}
            <h1 className="font-gotham-black text-brand text-2xl sm:text-3xl lg:text-[40px] leading-tight mb-4">
              {study.title}
            </h1>
            <p className="font-gotham-book text-brand text-base sm:text-lg leading-relaxed mb-6">
              {study.summary}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {study.services.map((service) => (
                <span
                  key={service}
                  className="text-xs font-gotham-medium text-brand bg-[#eef3ff] px-3 py-1.5 rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
            <p className="font-gotham-medium text-brand text-sm">
              Client:{" "}
              <span className="font-gotham-book text-brand/80">
                {study.client}
              </span>
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-oval-blue rounded-xl p-4 sm:p-6">
              <Image
                src={study.image}
                alt={study.title}
                width={480}
                height={400}
                className="w-full h-auto"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Blue showcase section */}
      <section className="bg-blue py-10 sm:py-14 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <Image
                src={study.image}
                alt={study.title}
                width={520}
                height={420}
                className="w-full h-auto rounded-lg"
              />
            </div>
            <div>
              <p className="font-gotham-medium text-white/70 text-sm uppercase tracking-wide mb-2">
                {study.industry}
              </p>
              <h2 className="font-gotham-black text-white text-xl sm:text-2xl lg:text-3xl leading-tight mb-4">
                What we delivered for {study.client}
              </h2>
              <p className="font-gotham-book text-white/90 text-base sm:text-lg leading-relaxed mb-6">
                {study.solution}
              </p>
              <Link href="/contact" className="btn-brand-light">
                Start Your Project
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

interface CaseStudyResultsProps {
  results: string[];
}

export function CaseStudyResults({ results }: CaseStudyResultsProps) {
  return (
    <section className="bg-brand py-10 sm:py-14">
      <div className="site-container">
        <SectionDivider label="Key Results" light />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 -mt-2">
          {results.map((result) => (
            <div
              key={result}
              className="flex items-start gap-3 bg-white/10 rounded-xl p-5 border border-white/15"
            >
              <span className="mt-1.5 w-2 h-2 rounded-full bg-green shrink-0" />
              <p className="font-gotham-book text-white text-sm sm:text-base leading-relaxed">
                {result}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/PageHero";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { FeatureBlock } from "@/components/ui/FeatureBlock";
import { WeFocusBanner } from "@/components/sections/WeFocusBanner";
import {
  CaseStudyHero,
  CaseStudyResults,
} from "@/components/case-studies/CaseStudyDetailSections";
import {
  caseStudies,
  getCaseStudyBySlug,
} from "@/lib/case-studies-data";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: `${study.title} | Oarlock Case Study`,
    description: study.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <div className="flex flex-col bg-white">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: study.client },
        ]}
      />

      <CaseStudyHero study={study} />

      {study.sections.map((section) => (
        <div key={section.label}>
          <div className="site-container">
            <SectionDivider label={section.label} />
          </div>
          <FeatureBlock
            title={section.title}
            description={section.description}
            image={section.image}
            imageAlt={section.title}
            reversed={section.reversed}
            tinted={section.tinted}
          />
        </div>
      ))}

      <CaseStudyResults results={study.results} />

      <WeFocusBanner
        title="Want results like this for your business?"
        buttonText="Start Your Project"
        buttonHref="/contact"
      />

      <section className="site-container py-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link
          href="/case-studies"
          className="btn-outline-brand w-full sm:w-auto text-center"
        >
          ← All Case Studies
        </Link>
        <Link href="/contact" className="btn-brand w-full sm:w-auto text-center">
          Get A Free Quote
        </Link>
      </section>
    </div>
  );
}

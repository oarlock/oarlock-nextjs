import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/PageHero";
import { WeFocusBanner } from "@/components/sections/WeFocusBanner";
import {
  CaseStudyHero,
  CaseStudyBlocks,
  CaseStudyConfidentiality,
  CaseStudyCta,
} from "@/components/case-studies/CaseStudyDetailSections";
import { caseStudies, getCaseStudyBySlug } from "@/lib/case-studies-data";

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

      <CaseStudyBlocks blocks={study.blocks} />

      <WeFocusBanner
        title="Want results like this for your business?"
        buttonText="Start Your Project"
        buttonHref="/contact"
      />

      {study.confidentiality && (
        <CaseStudyConfidentiality note={study.confidentiality} />
      )}

      <CaseStudyCta />
    </div>
  );
}

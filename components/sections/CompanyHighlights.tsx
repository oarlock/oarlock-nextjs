import Image from "next/image";
import { companyHighlights } from "@/lib/home-data";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function CompanyHighlights() {
  return (
    <section className="bg-[#f4f7fb] border-y border-[#e6ebf3]">
      <div className="site-container py-8 sm:py-10 lg:py-12">
        <SectionHeader
          eyebrow="What We Do"
          title="Your full-stack technology partner"
          description="From AI agents and chatbots to UI/UX design, app development, and cloud deployment — Oarlock covers every layer of your product."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
          {companyHighlights.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-xl p-4 sm:p-5 card-shadow hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#eef3ff] flex items-center justify-center">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={26}
                    height={26}
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="font-gotham-black text-brand text-sm sm:text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="font-gotham-book text-brand/80 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

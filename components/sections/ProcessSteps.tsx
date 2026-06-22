import { processSteps } from "@/lib/home-data";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function ProcessSteps() {
  return (
    <section className="bg-brand py-10 sm:py-14 lg:py-20">
      <div className="site-container">
        <SectionHeader
          eyebrow="How We Work"
          title="A proven process from first call to live product"
          description="Every project is unique, but our approach stays consistent — transparent communication, regular demos, and no surprises at launch."
          light
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
          {processSteps.map((step, index) => (
            <div key={step.number} className="relative text-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/15 border-2 border-white/30 flex items-center justify-center mx-auto mb-3">
                <span className="font-gotham-black text-white text-lg sm:text-xl">
                  {step.number}
                </span>
              </div>
              <h3 className="font-gotham-black text-white text-sm sm:text-base mb-1.5">
                {step.title}
              </h3>
              <p className="font-gotham-book text-white/75 text-xs sm:text-sm leading-relaxed hidden sm:block">
                {step.description}
              </p>

              {/* Connector arrow on desktop */}
              {index < processSteps.length - 1 && (
                <span className="hidden lg:block absolute top-6 -right-3 text-white/40 text-lg">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

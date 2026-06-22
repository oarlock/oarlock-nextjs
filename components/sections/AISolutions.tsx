import Image from "next/image";
import Link from "next/link";
import { aiSolutions } from "@/lib/home-data";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AISolutions() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-20" id="ai-solutions">
      <div className="site-container">
        <SectionHeader
          eyebrow="Artificial Intelligence"
          title="AI solutions built for real products — not just demos"
          description="We design, build, and deploy AI that works inside your product — chatbots your users talk to, agents that automate tasks, and orchestrators that connect everything."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {aiSolutions.map((solution) => (
            <div
              key={solution.title}
              className={`rounded-xl p-5 sm:p-6 flex flex-col ${
                solution.featured
                  ? "bg-brand text-white card-shadow ring-2 ring-brand"
                  : "bg-[#f4f7fb] border border-[#e6ebf3]"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${
                  solution.featured ? "bg-white/15" : "bg-white"
                }`}
              >
                <Image
                  src={solution.icon}
                  alt={solution.title}
                  width={28}
                  height={28}
                />
              </div>

              <h3
                className={`font-gotham-black text-lg mb-3 ${
                  solution.featured ? "text-white" : "text-brand"
                }`}
              >
                {solution.title}
              </h3>
              <p
                className={`font-gotham-book text-sm sm:text-base leading-relaxed flex-1 mb-4 ${
                  solution.featured ? "text-white/85" : "text-brand/80"
                }`}
              >
                {solution.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {solution.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-xs font-gotham-medium px-2.5 py-1 rounded-full ${
                      solution.featured
                        ? "bg-white/15 text-white"
                        : "bg-white text-brand border border-[#e6ebf3]"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-10">
          <Link href="/contact" className="btn-brand w-full sm:w-auto">
            Discuss Your AI Project
          </Link>
        </div>
      </div>
    </section>
  );
}

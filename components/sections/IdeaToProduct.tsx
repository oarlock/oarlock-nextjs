import Image from "next/image";
import Link from "next/link";
import { ideaToProductSteps } from "@/lib/home-data";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function IdeaToProduct() {
  return (
    <section className="bg-[#f4f7fb] py-10 sm:py-14 lg:py-20" id="idea-to-product">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <SectionHeader
              eyebrow="Our Signature Process"
              title="We turn your idea into a complete product"
              description="Most agencies stop at design or code. Oarlock takes you from a rough concept all the way to a launched, AI-powered product — with UI/UX, development, AI integration, and deployment handled by one team."
              align="left"
            />
            <Link href="/contact" className="btn-brand w-full sm:w-auto">
              Bring Us Your Idea
            </Link>
          </div>

          <div className="hidden lg:flex justify-center items-center">
            <Image
              src="/images/about_us_illustration.png"
              alt="Idea to product"
              width={440}
              height={360}
              className="w-full h-auto max-w-sm"
            />
          </div>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5 mt-8 lg:mt-4">
          {ideaToProductSteps.map((step) => (
            <div
              key={step.step}
              className="bg-white rounded-xl p-5 card-shadow hover:shadow-lg transition-shadow"
            >
              <span className="font-gotham-black text-blue text-2xl mb-3 block">
                {step.step}
              </span>
              <h3 className="font-gotham-black text-brand text-base sm:text-lg mb-2">
                {step.title}
              </h3>
              <p className="font-gotham-book text-brand/80 text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

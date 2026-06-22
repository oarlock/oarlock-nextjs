import Image from "next/image";
import { deliveryCapabilities } from "@/lib/home-data";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function FullStackDelivery() {
  return (
    <section className="bg-white py-10 sm:py-14 lg:py-20">
      <div className="site-container">
        <SectionHeader
          eyebrow="End-to-End Delivery"
          title="One team for everything in IT — design to deployment and beyond"
          description="Whether you need a mobile app with AI, an enterprise platform, or full cloud infrastructure — Oarlock handles every layer so you don't have to coordinate multiple vendors."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {deliveryCapabilities.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 p-5 rounded-xl border border-[#e6ebf3] hover:border-blue/30 hover:shadow-md transition-all bg-white"
            >
              <div className="shrink-0 w-11 h-11 rounded-full bg-[#eef3ff] flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={24}
                  height={24}
                />
              </div>
              <div>
                <h3 className="font-gotham-black text-brand text-base mb-1.5">
                  {item.title}
                </h3>
                <p className="font-gotham-book text-brand/75 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

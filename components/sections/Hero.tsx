import Image from "next/image";
import Link from "next/link";
import { stats } from "@/lib/home-data";
import { brand } from "@/lib/brand";

export function Hero() {
  return (
    <section className="bg-white">
      <div className="site-container">
        <div className="spacing-top hidden sm:block" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center py-8 sm:py-12 lg:py-16">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#eef3ff] px-3 sm:px-4 py-1.5 sm:py-2 mb-4 sm:mb-5">
              <span className="w-2 h-2 rounded-full bg-green shrink-0" />
              <span className="font-gotham-medium text-brand text-xs sm:text-sm">
                AI Agents · Chatbots · Full-Stack Product Delivery
              </span>
            </div>

            <h1 className="font-gotham-black text-brand text-[26px] sm:text-[32px] lg:text-[40px] leading-tight mb-4">
              From idea to AI-powered product — we build, deploy, and scale it
              all
            </h1>
            <p className="font-gotham-book text-brand text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 leading-relaxed max-w-xl">
              Oarlock turns your ideas into polished UI/UX, production-ready
              code, and intelligent AI features — chatbots, custom agents, and
              orchestration layers included. One team for design, development,
              deployment, and everything in IT.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-10">
              <Link href="/contact" className="btn-brand w-full sm:w-auto text-center">
                Start Your Project
              </Link>
              <Link
                href="/products"
                className="btn-outline-brand w-full sm:w-auto text-center"
              >
                Our Products
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-[#e6ebf3]">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="font-gotham-black text-brand text-xl sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="font-gotham-book text-brand/70 text-xs sm:text-sm mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Image
              src="/images/Homepage_illustration Copy.png"
              alt={brand.name}
              width={480}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}

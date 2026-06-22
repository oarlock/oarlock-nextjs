import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products-data";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { FeatureBlock } from "@/components/ui/FeatureBlock";
import { WeFocusBanner } from "@/components/sections/WeFocusBanner";

interface ProductDetailHeroProps {
  product: Product;
}

export function ProductDetailHero({ product }: ProductDetailHeroProps) {
  return (
    <>
      {/* Top hero — landing page style */}
      <section className="site-container py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            {product.heroEyebrow && (
              <p className="font-gotham-black text-brand text-sm sm:text-base mb-3">
                {product.heroEyebrow}
              </p>
            )}
            {product.brandName && (
              <p className="font-gotham-medium text-blue text-xs sm:text-sm uppercase tracking-wide mb-2">
                {product.brandName}
              </p>
            )}
            {product.underOarlock && (
              <span className="inline-block font-gotham-medium text-green text-xs uppercase tracking-wide bg-[#eef3ff] px-3 py-1 rounded-full mb-3">
                Oarlock Product
              </span>
            )}
            <h1 className="font-gotham-black text-brand text-2xl sm:text-3xl lg:text-[40px] leading-tight mb-4">
              {product.tagline}
            </h1>
            <p className="font-gotham-book text-brand text-base sm:text-lg lg:text-xl leading-relaxed mb-6 sm:mb-8 max-w-xl">
              {product.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link href="/contact" className="btn-brand w-full sm:w-auto text-center">
                {product.underOarlock
                  ? "Start with AI Agent Factory"
                  : "Request a Demo"}
              </Link>
              <Link
                href="/products"
                className="btn-outline-brand w-full sm:w-auto text-center"
              >
                All Products
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Image
              src={product.heroImage}
              alt={product.name}
              width={480}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* Blue hero — single_product style */}
      <section className="bg-blue py-10 sm:py-14 lg:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="flex justify-center order-2 lg:order-1">
              <div className="relative w-full max-w-[280px] sm:max-w-xs">
                <div className="iphone-x bg-[#1a1a2e] flex items-center justify-center">
                  <Image
                    src={product.icon}
                    alt={product.name}
                    width={64}
                    height={64}
                    className="mt-16 opacity-90"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-gotham-black text-white text-xl sm:text-2xl lg:text-[36px] leading-tight mb-4">
                {product.name}
              </h2>
              <p className="font-gotham-book text-white/90 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8">
                {product.description}
              </p>
              <Link href="/contact" className="btn-brand-light">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

interface ProductFeaturesGridProps {
  features: string[];
}

export function ProductFeaturesGrid({ features }: ProductFeaturesGridProps) {
  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="site-container">
        <SectionDivider label="All Features" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 -mt-4">
          {features.map((feature) => (
            <div
              key={feature}
              className="flex items-start gap-3 bg-[#f4f7fb] rounded-xl p-5 border border-[#e6ebf3]"
            >
              <span className="mt-1 w-2 h-2 rounded-full bg-green shrink-0" />
              <p className="font-gotham-book text-brand text-sm sm:text-base">
                {feature}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

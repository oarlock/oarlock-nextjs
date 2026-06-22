import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { products } from "@/lib/products-data";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Our Products | ${brand.name}`,
  description:
    "Explore Oarlock products — AI Agent Factory, PMS, Channel Manager, and F&B platform.",
};

export default function ProductsPage() {
  return (
    <div className="flex flex-col bg-white">
      <PageHero
        eyebrow="Our Products"
        title="Products we've built — and products we run"
        description="From our in-house AI Agent Factory to hospitality and F&B platforms under separate brands — Oarlock builds and operates real products, not just client projects."
      />

      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {products.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className={`group rounded-xl p-6 sm:p-8 flex flex-col transition-all hover:shadow-lg ${
                product.underOarlock
                  ? "bg-brand text-white ring-2 ring-brand"
                  : "bg-[#f4f7fb] border border-[#e6ebf3] hover:border-blue/20"
              }`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${
                    product.underOarlock ? "bg-white/15" : "bg-white"
                  }`}
                >
                  <Image
                    src={product.icon}
                    alt={product.name}
                    width={28}
                    height={28}
                  />
                </div>
                <div>
                  {product.brandName && (
                    <p
                      className={`font-gotham-medium text-xs uppercase tracking-wide mb-1 ${
                        product.underOarlock ? "text-white/70" : "text-blue"
                      }`}
                    >
                      {product.brandName}
                    </p>
                  )}
                  {product.underOarlock && (
                    <p className="font-gotham-medium text-green text-xs uppercase tracking-wide mb-1">
                      Oarlock Product
                    </p>
                  )}
                  <h2
                    className={`font-gotham-black text-lg sm:text-xl group-hover:opacity-90 ${
                      product.underOarlock ? "text-white" : "text-brand"
                    }`}
                  >
                    {product.name}
                  </h2>
                </div>
              </div>

              <p
                className={`font-gotham-book text-sm sm:text-base leading-relaxed mb-4 flex-1 ${
                  product.underOarlock ? "text-white/85" : "text-brand/80"
                }`}
              >
                {product.tagline}
              </p>

              <span
                className={`font-gotham-black text-sm ${
                  product.underOarlock ? "text-white" : "text-blue"
                }`}
              >
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

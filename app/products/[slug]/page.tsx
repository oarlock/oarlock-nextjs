import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/ui/PageHero";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { FeatureBlock } from "@/components/ui/FeatureBlock";
import { WeFocusBanner } from "@/components/sections/WeFocusBanner";
import {
  ProductDetailHero,
  ProductFeaturesGrid,
} from "@/components/products/ProductDetailSections";
import { getProductBySlug, products } from "@/lib/products-data";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} | Oarlock Products`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="flex flex-col bg-white">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <ProductDetailHero product={product} />

      {product.sections.map((section) => (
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
            highlights={section.highlights}
          />
        </div>
      ))}

      <ProductFeaturesGrid features={product.features} />

      <WeFocusBanner
        title={`Ready to get started with ${product.name}?`}
        buttonText="Contact Us"
        buttonHref="/contact"
      />

      <section className="site-container py-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
        <Link
          href="/products"
          className="btn-outline-brand w-full sm:w-auto text-center"
        >
          ← All Products
        </Link>
        <Link href="/contact" className="btn-brand w-full sm:w-auto text-center">
          Get In Touch
        </Link>
      </section>
    </div>
  );
}

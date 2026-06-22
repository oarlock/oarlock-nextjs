import Link from "next/link";

export function CTABanner() {
  return (
    <section className="bg-green py-10 sm:py-14 lg:py-16 bg-oval-white-circle">
      <div className="site-container">
        <div className="text-center max-w-2xl mx-auto px-2">
          <h2 className="font-gotham-black text-white text-xl sm:text-2xl lg:text-3xl leading-tight mb-4">
            Ready to build your AI-powered product?
          </h2>
          <p className="font-gotham-book text-white/90 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 leading-relaxed">
            Tell us your idea — we&apos;ll handle the UI/UX, development, AI
            integration, and deployment. Get a free consultation and project
            estimate today.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/contact" className="btn-brand-light w-full sm:w-auto">
              Get A Free Quote
            </Link>
            <Link href="/about" className="btn-outline-white w-full sm:w-auto">
              Learn About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

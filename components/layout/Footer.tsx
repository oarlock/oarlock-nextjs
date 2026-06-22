import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/layout/BrandMark";
import { brand } from "@/lib/brand";
import { footerLinks } from "@/lib/navigation";

const socialLinks = [
  { href: "#", icon: "/icons/facebook.png", alt: "Facebook" },
  { href: "#", icon: "/icons/in.png", alt: "LinkedIn" },
  { href: "#", icon: "/icons/instagram.png", alt: "Instagram" },
  { href: "#", icon: "/icons/pintrest.png", alt: "Pinterest" },
  { href: "#", icon: "/icons/be.png", alt: "Behance" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand text-white mt-auto">
      <div className="site-container py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <BrandMark variant="footer" />
            <p className="font-gotham-book text-white/80 text-sm leading-relaxed">
              {brand.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-gotham-black text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-gotham-book text-white/80 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-gotham-black text-lg mb-4">Our Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-gotham-book text-white/80 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-gotham-black text-lg mb-4">Get In Touch</h4>
            <p className="font-gotham-book text-white/80 text-sm mb-4">
              Have a project or product idea? We&apos;d love to hear from you.
            </p>
            <Link href="/contact" className="btn-brand-light mb-6">
              Contact Us
            </Link>
            <div className="flex items-center gap-3">
              {socialLinks.map((link) => (
                <Link
                  key={link.alt}
                  href={link.href}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                  aria-label={link.alt}
                >
                  <Image
                    src={link.icon}
                    alt={link.alt}
                    width={18}
                    height={18}
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-10 pt-6 text-center">
          <p className="font-gotham-book text-white/70 text-sm">
            © {currentYear} {brand.legalName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  { href: "#", icon: "/icons/facebook.png", alt: "Facebook" },
  { href: "#", icon: "/icons/in.png", alt: "LinkedIn" },
  { href: "#", icon: "/icons/instagram.png", alt: "Instagram" },
  { href: "#", icon: "/icons/pintrest.png", alt: "Pinterest" },
  { href: "#", icon: "/icons/be.png", alt: "Behance" },
];

export function TopNav() {
  return (
    <nav className="hidden sm:block bg-brand text-white">
      <div className="site-container">
        <div className="flex items-center justify-between gap-4 py-2.5 text-sm">
          {/* Left — contact & value prop */}
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="mailto:hello@oarlock.com"
              className="font-gotham-book text-white/90 hover:text-white transition-colors shrink-0 hidden md:inline-flex items-center gap-1.5"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
              hello@oarlock.com
            </a>
            <span className="text-white/30 hidden md:inline">|</span>
            <p className="font-gotham-book text-white/75 text-xs lg:text-sm truncate hidden lg:block">
              AI agents · Web & mobile apps · Product development
            </p>
          </div>

          {/* Right — quick links, social, CTA */}
          <div className="flex items-center gap-3 lg:gap-5 shrink-0">
            <div className="hidden lg:flex items-center gap-4">
              <Link
                href="/products/ai-agent-factory"
                className="font-gotham-medium text-white/85 hover:text-white text-xs transition-colors"
              >
                AI Agent Factory
              </Link>
              <Link
                href="/case-studies"
                className="font-gotham-medium text-white/85 hover:text-white text-xs transition-colors"
              >
                Case Studies
              </Link>
            </div>

            <span className="text-white/30 hidden lg:inline">|</span>

            <ul className="flex items-center gap-2.5">
              {socialLinks.map((link) => (
                <li key={link.alt}>
                  <Link
                    href={link.href}
                    className="flex items-center justify-center w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    aria-label={link.alt}
                  >
                    <Image
                      src={link.icon}
                      alt={link.alt}
                      width={16}
                      height={16}
                    />
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="font-gotham-black text-xs lg:text-sm text-brand bg-white hover:bg-white/90 px-3 lg:px-4 py-1.5 rounded-full transition-colors whitespace-nowrap"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

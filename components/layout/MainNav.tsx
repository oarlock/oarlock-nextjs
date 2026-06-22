"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/layout/BrandMark";
import { mainNavLinks } from "@/lib/navigation";
import { isNavActive } from "@/lib/nav-utils";

export function MainNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="bg-white header-shadow sticky top-0 z-50">
      <div className="site-container">
        <div className="flex items-center justify-between py-3">
          <BrandMark variant="nav" />

          <button
            type="button"
            className="lg:hidden p-1.5 text-brand"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          <div className="hidden lg:flex items-center gap-6">
            <ul className="flex items-center">
              {mainNavLinks.map((link) => {
                const active = isNavActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`nav-link-item transition-colors hover:text-brand ${
                        active ? "text-brand" : "text-[#7a7a7a]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <Link href="/contact" className="nav-button">
              Contact Us
            </Link>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-100">
            <ul className="flex flex-col gap-0.5 pt-3">
              {mainNavLinks.map((link) => {
                const active = isNavActive(pathname, link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block nav-link-item py-2 ${
                        active ? "text-brand" : "text-[#7a7a7a]"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="nav-button w-full"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
}

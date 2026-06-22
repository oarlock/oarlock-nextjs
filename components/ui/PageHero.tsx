import Link from "next/link";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: PageHeroProps) {
  return (
    <section className="bg-white border-b border-[#e6ebf3]">
      <div className="site-container py-10 sm:py-14 lg:py-16">
        {eyebrow && (
          <p className="font-gotham-medium text-blue text-xs sm:text-sm uppercase tracking-wide mb-2">
            {eyebrow}
          </p>
        )}
        <h1 className="font-gotham-black text-brand text-2xl sm:text-3xl lg:text-4xl leading-tight mb-4 max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="font-gotham-book text-brand/80 text-base sm:text-lg leading-relaxed max-w-2xl mb-6">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="site-container py-4 text-sm" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 font-gotham-book text-brand/60">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            {index > 0 && <span>/</span>}
            {item.href ? (
              <Link href={item.href} className="hover:text-brand transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-brand">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

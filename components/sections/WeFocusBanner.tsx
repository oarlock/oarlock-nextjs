import Link from "next/link";

interface WeFocusBannerProps {
  title?: string;
  buttonText?: string;
  buttonHref?: string;
}

export function WeFocusBanner({
  title = "We are as focused as you're towards making your dreams happen",
  buttonText = "Start now!",
  buttonHref = "/contact",
}: WeFocusBannerProps) {
  return (
    <section className="bg-we-focus py-10 sm:py-14 lg:py-16">
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <h3 className="font-gotham-black text-brand text-xl sm:text-2xl lg:text-[32px] leading-tight max-w-2xl">
            {title}
          </h3>
          <Link
            href={buttonHref}
            className="btn-brand px-8 lg:px-10 w-full sm:w-auto text-center shrink-0"
          >
            {buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
}

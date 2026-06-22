import Image from "next/image";

interface FeatureBlockProps {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  reversed?: boolean;
  tinted?: boolean;
  highlights?: { icon: string; text: string }[];
  children?: React.ReactNode;
}

export function FeatureBlock({
  title,
  description,
  image,
  imageAlt,
  reversed = false,
  tinted = false,
  highlights,
  children,
}: FeatureBlockProps) {
  return (
    <div
      className={`py-10 sm:py-14 lg:py-16 ${
        tinted ? "landing-section-alt" : "bg-white"
      }`}
    >
      <div className="site-container">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
            reversed ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <div className={reversed ? "lg:order-2" : ""}>
            <h3 className="font-gotham-black text-brand text-xl sm:text-2xl lg:text-[32px] leading-tight mb-4">
              {title}
            </h3>
            <p className="font-gotham-book text-brand/80 text-sm sm:text-base lg:text-lg leading-relaxed mb-6">
              {description}
            </p>

            {highlights && highlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {highlights.map((item) => (
                  <div key={item.text} className="flex items-start gap-3">
                    <Image
                      src={item.icon}
                      alt=""
                      width={48}
                      height={48}
                      className="shrink-0"
                      aria-hidden
                    />
                    <p className="font-gotham-medium text-brand text-sm sm:text-base leading-snug pt-1 whitespace-pre-line">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {children}
          </div>

          <div className={`flex justify-center ${reversed ? "lg:order-1" : ""}`}>
            <Image
              src={image}
              alt={imageAlt}
              width={520}
              height={420}
              className="w-full h-auto max-w-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

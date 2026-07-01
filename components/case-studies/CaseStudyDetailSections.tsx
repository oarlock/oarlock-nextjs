import Image from "next/image";
import Link from "next/link";
import { SectionDivider } from "@/components/ui/SectionDivider";
import type {
  BlockBackground,
  CapabilitiesBlock,
  CaseStudy,
  CaseStudyBlock,
  FlowBlock,
  ListBlock,
  NarrativeBlock,
  QuoteBlock,
  ShowcaseBlock,
  StatsBlock,
  TechStackBlock,
} from "@/lib/case-studies-data";

/* ─── Design helpers: map JSON design tokens to styling ─── */

function backgroundClass(bg: BlockBackground = "white"): string {
  switch (bg) {
    case "tinted":
      return "landing-section-alt";
    case "brand":
      return "bg-brand";
    case "blue":
      return "bg-blue";
    case "light-blue":
      return "bg-[#bbe4f9]";
    default:
      return "bg-white";
  }
}

function isDarkBackground(bg: BlockBackground = "white"): boolean {
  return bg === "brand" || bg === "blue";
}

const SECTION_PADDING = "py-10 sm:py-14 lg:py-16";

/* ─── Hero ─── */

interface CaseStudyHeroProps {
  study: CaseStudy;
}

export function CaseStudyHero({ study }: CaseStudyHeroProps) {
  return (
    <>
      <section className="site-container py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            {study.heroEyebrow && (
              <p className="font-gotham-medium text-blue text-xs sm:text-sm uppercase tracking-wide mb-3">
                {study.heroEyebrow}
              </p>
            )}
            <h1 className="font-gotham-black text-brand text-2xl sm:text-3xl lg:text-[40px] leading-tight mb-4">
              {study.title}
            </h1>
            <p className="font-gotham-book text-brand text-base sm:text-lg leading-relaxed mb-6">
              {study.summary}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
              {study.services.map((service) => (
                <span
                  key={service}
                  className="text-xs font-gotham-medium text-brand bg-[#eef3ff] px-3 py-1.5 rounded-full"
                >
                  {service}
                </span>
              ))}
            </div>
            <p className="font-gotham-medium text-brand text-sm">
              Client:{" "}
              <span className="font-gotham-book text-brand/80">
                {study.client}
              </span>
              <span className="mx-2 text-brand/30">·</span>
              <span className="font-gotham-book text-brand/80">
                {study.industry}
              </span>
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="bg-oval-blue rounded-xl p-4 sm:p-6">
              <Image
                src={study.image}
                alt={study.title}
                width={480}
                height={400}
                className="w-full h-auto"
                priority
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {study.heroMetrics && study.heroMetrics.length > 0 && (
        <section className="bg-brand py-8 sm:py-10">
          <div className="site-container">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {study.heroMetrics.map((metric) => (
                <div key={metric.label} className="text-center">
                  <p className="font-gotham-black text-green text-2xl sm:text-3xl lg:text-4xl leading-none mb-2">
                    {metric.value}
                  </p>
                  <p className="font-gotham-book text-white/80 text-xs sm:text-sm leading-snug">
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

/* ─── Block: Narrative ─── */

function NarrativeSection({ block }: { block: NarrativeBlock }) {
  const dark = isDarkBackground(block.background);
  const hasImage = Boolean(block.image);

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container">
        <SectionDivider label={block.label} light={dark} className="pt-0" />
        <div
          className={
            hasImage
              ? `grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  block.reversed ? "lg:[&>*:first-child]:order-2" : ""
                }`
              : "max-w-3xl mx-auto text-center"
          }
        >
          <div className={block.reversed && hasImage ? "lg:order-2" : ""}>
            <h3
              className={`font-gotham-black text-xl sm:text-2xl lg:text-[32px] leading-tight mb-4 ${
                dark ? "text-white" : "text-brand"
              }`}
            >
              {block.title}
            </h3>
            {block.body.map((paragraph, index) => (
              <p
                key={index}
                className={`font-gotham-book text-sm sm:text-base lg:text-lg leading-relaxed mb-4 ${
                  dark ? "text-white/90" : "text-brand/80"
                }`}
              >
                {paragraph}
              </p>
            ))}
            {block.bullets && block.bullets.length > 0 && (
              <ul className="mt-4 space-y-2">
                {block.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3">
                    <span className="mt-2 w-2 h-2 rounded-full bg-green shrink-0" />
                    <span
                      className={`font-gotham-book text-sm sm:text-base leading-relaxed ${
                        dark ? "text-white/90" : "text-brand/80"
                      }`}
                    >
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {hasImage && (
            <div
              className={`flex flex-col items-center ${
                block.reversed ? "lg:order-1" : ""
              }`}
            >
              <div className="bg-oval-blue rounded-xl p-4 w-full">
                <Image
                  src={block.image as string}
                  alt={block.title}
                  width={560}
                  height={440}
                  className="w-full h-auto"
                  unoptimized
                />
              </div>
              {block.imageCaption && (
                <p
                  className={`font-gotham-book text-xs sm:text-sm mt-3 text-center ${
                    dark ? "text-white/70" : "text-brand/60"
                  }`}
                >
                  {block.imageCaption}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── Block: List (objectives / contributions) ─── */

function ListSection({ block }: { block: ListBlock }) {
  const dark = isDarkBackground(block.background);
  const columns = block.columns === 1 ? "sm:grid-cols-1" : "sm:grid-cols-2";

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container">
        <SectionDivider label={block.label} light={dark} className="pt-0" />
        {block.title && (
          <h3
            className={`font-gotham-black text-xl sm:text-2xl lg:text-[28px] leading-tight mb-6 ${
              dark ? "text-white" : "text-brand"
            }`}
          >
            {block.title}
          </h3>
        )}
        <div className={`grid grid-cols-1 ${columns} gap-4`}>
          {block.items.map((item, index) => (
            <div
              key={item}
              className={`flex items-start gap-3 rounded-xl p-5 border ${
                dark
                  ? "bg-white/10 border-white/15"
                  : "bg-white border-[#e6ebf3] card-shadow"
              }`}
            >
              {block.variant === "number" ? (
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green text-white font-gotham-black text-xs shrink-0">
                  {index + 1}
                </span>
              ) : (
                <span className="mt-1.5 w-2 h-2 rounded-full bg-green shrink-0" />
              )}
              <p
                className={`font-gotham-book text-sm sm:text-base leading-relaxed ${
                  dark ? "text-white" : "text-brand/85"
                }`}
              >
                {item}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Block: Stats ─── */

function StatsSection({ block }: { block: StatsBlock }) {
  const dark = isDarkBackground(block.background);

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container">
        {block.label && (
          <SectionDivider label={block.label} light={dark} className="pt-0" />
        )}
        {block.title && (
          <h3
            className={`font-gotham-black text-xl sm:text-2xl lg:text-[28px] leading-tight mb-8 text-center ${
              dark ? "text-white" : "text-brand"
            }`}
          >
            {block.title}
          </h3>
        )}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {block.stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-xl p-5 sm:p-6 text-center ${
                dark ? "bg-white/10 border border-white/15" : "bg-[#eef3ff]"
              }`}
            >
              <p className="font-gotham-black text-green text-2xl sm:text-3xl lg:text-[38px] leading-none mb-2">
                {stat.value}
              </p>
              <p
                className={`font-gotham-book text-xs sm:text-sm leading-snug ${
                  dark ? "text-white/80" : "text-brand/70"
                }`}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Block: Flow (architecture diagram) ─── */

function FlowSection({ block }: { block: FlowBlock }) {
  const dark = isDarkBackground(block.background);

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container">
        <SectionDivider label={block.label} light={dark} className="pt-0" />
        {block.title && (
          <h3
            className={`font-gotham-black text-xl sm:text-2xl lg:text-[28px] leading-tight mb-8 text-center ${
              dark ? "text-white" : "text-brand"
            }`}
          >
            {block.title}
          </h3>
        )}
        <div className="flex flex-wrap items-stretch justify-center gap-3 sm:gap-4">
          {block.steps.map((step, index) => (
            <div key={step} className="flex items-center gap-3 sm:gap-4">
              <div
                className={`rounded-xl px-4 py-3 sm:px-5 sm:py-4 text-center font-gotham-medium text-xs sm:text-sm leading-snug ${
                  dark
                    ? "bg-white/10 border border-white/20 text-white"
                    : "bg-white border border-[#e6ebf3] text-brand card-shadow"
                }`}
              >
                {step}
              </div>
              {index < block.steps.length - 1 && (
                <span
                  className={`font-gotham-black text-lg ${
                    dark ? "text-green" : "text-blue"
                  }`}
                  aria-hidden
                >
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Block: Capabilities table ─── */

function CapabilitiesSection({ block }: { block: CapabilitiesBlock }) {
  const dark = isDarkBackground(block.background);

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container">
        <SectionDivider label={block.label} light={dark} className="pt-0" />
        {block.title && (
          <h3
            className={`font-gotham-black text-xl sm:text-2xl lg:text-[28px] leading-tight mb-6 ${
              dark ? "text-white" : "text-brand"
            }`}
          >
            {block.title}
          </h3>
        )}
        <div
          className={`rounded-xl overflow-hidden border ${
            dark ? "border-white/15" : "border-[#e6ebf3]"
          }`}
        >
          {block.rows.map((row, index) => (
            <div
              key={row.capability}
              className={`grid grid-cols-1 sm:grid-cols-5 gap-1 sm:gap-4 px-5 py-4 ${
                index % 2 === 0
                  ? dark
                    ? "bg-white/5"
                    : "bg-white"
                  : dark
                    ? "bg-white/10"
                    : "bg-[#f6f9fe]"
              }`}
            >
              <div
                className={`sm:col-span-2 font-gotham-medium text-sm sm:text-base flex items-center gap-2 ${
                  dark ? "text-white" : "text-brand"
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-green shrink-0" />
                {row.capability}
              </div>
              <p
                className={`sm:col-span-3 font-gotham-book text-sm sm:text-base leading-relaxed ${
                  dark ? "text-white/80" : "text-brand/70"
                }`}
              >
                {row.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Block: Tech stack ─── */

function TechStackSection({ block }: { block: TechStackBlock }) {
  const dark = isDarkBackground(block.background);

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container">
        <SectionDivider label={block.label} light={dark} className="pt-0" />
        {block.title && (
          <h3
            className={`font-gotham-black text-lg sm:text-xl leading-tight mb-6 ${
              dark ? "text-white" : "text-brand"
            }`}
          >
            {block.title}
          </h3>
        )}
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {block.items.map((item) => (
            <span
              key={item}
              className={`font-gotham-medium text-sm px-4 py-2 rounded-full ${
                dark
                  ? "bg-white/10 border border-white/20 text-white"
                  : "bg-white border border-[#dbe3f0] text-brand card-shadow"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Block: Showcase ─── */

function ShowcaseSection({ block }: { block: ShowcaseBlock }) {
  const dark = isDarkBackground(block.background);

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container">
        {block.label && (
          <SectionDivider label={block.label} light={dark} className="pt-0" />
        )}
        {block.title && (
          <h3
            className={`font-gotham-black text-xl sm:text-2xl lg:text-[28px] leading-tight mb-6 text-center ${
              dark ? "text-white" : "text-brand"
            }`}
          >
            {block.title}
          </h3>
        )}
        <div className="bg-oval-blue rounded-2xl p-4 sm:p-8 max-w-4xl mx-auto">
          <Image
            src={block.image}
            alt={block.title ?? "Project showcase"}
            width={960}
            height={600}
            className="w-full h-auto rounded-lg"
            unoptimized
          />
        </div>
        {block.caption && (
          <p
            className={`font-gotham-book text-sm mt-4 text-center max-w-2xl mx-auto ${
              dark ? "text-white/70" : "text-brand/60"
            }`}
          >
            {block.caption}
          </p>
        )}
      </div>
    </section>
  );
}

/* ─── Block: Quote ─── */

function QuoteSection({ block }: { block: QuoteBlock }) {
  const dark = isDarkBackground(block.background);

  return (
    <section className={`${SECTION_PADDING} ${backgroundClass(block.background)}`}>
      <div className="site-container max-w-3xl text-center">
        <span
          className={`font-gotham-black text-5xl sm:text-6xl leading-none block mb-2 ${
            dark ? "text-white/40" : "text-blue/40"
          }`}
          aria-hidden
        >
          &ldquo;
        </span>
        <p
          className={`font-gotham-black text-xl sm:text-2xl lg:text-[28px] leading-snug mb-6 ${
            dark ? "text-white" : "text-brand"
          }`}
        >
          {block.quote}
        </p>
        {(block.author || block.role) && (
          <p
            className={`font-gotham-medium text-sm sm:text-base ${
              dark ? "text-white/80" : "text-brand/70"
            }`}
          >
            {block.author}
            {block.author && block.role && " · "}
            {block.role && (
              <span className="font-gotham-book">{block.role}</span>
            )}
          </p>
        )}
      </div>
    </section>
  );
}

/* ─── Renderer: maps each block to its layout pattern ─── */

function renderBlock(block: CaseStudyBlock, index: number) {
  switch (block.type) {
    case "narrative":
      return <NarrativeSection key={index} block={block} />;
    case "list":
      return <ListSection key={index} block={block} />;
    case "stats":
      return <StatsSection key={index} block={block} />;
    case "flow":
      return <FlowSection key={index} block={block} />;
    case "capabilities":
      return <CapabilitiesSection key={index} block={block} />;
    case "techStack":
      return <TechStackSection key={index} block={block} />;
    case "showcase":
      return <ShowcaseSection key={index} block={block} />;
    case "quote":
      return <QuoteSection key={index} block={block} />;
    default:
      return null;
  }
}

interface CaseStudyBlocksProps {
  blocks: CaseStudyBlock[];
}

export function CaseStudyBlocks({ blocks }: CaseStudyBlocksProps) {
  return <>{blocks.map((block, index) => renderBlock(block, index))}</>;
}

/* ─── Confidentiality note ─── */

export function CaseStudyConfidentiality({ note }: { note: string }) {
  return (
    <section className="site-container py-6">
      <p className="font-gotham-book text-brand/50 text-xs leading-relaxed max-w-3xl mx-auto text-center italic">
        {note}
      </p>
    </section>
  );
}

export function CaseStudyCta() {
  return (
    <section className="site-container py-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
      <Link
        href="/case-studies"
        className="btn-outline-brand w-full sm:w-auto text-center"
      >
        ← All Case Studies
      </Link>
      <Link href="/contact" className="btn-brand w-full sm:w-auto text-center">
        Get A Free Quote
      </Link>
    </section>
  );
}

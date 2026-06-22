import Image from "next/image";
import Link from "next/link";

export function HowWeDoIt() {
  return (
    <section className="bg-brand py-14 lg:py-20">
      <div className="site-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="font-gotham-black text-white text-2xl lg:text-3xl mb-4">
              How We Do It
            </h2>
            <p className="font-gotham-book text-white text-base lg:text-lg mb-8 leading-relaxed pr-0 lg:pr-6">
              Every organisation is distinct, the requests they come up with
              are distinct, thus the challenges faced while developing a said
              product are unique in themselves. But what remains the same is our
              dedicated approach and innovative solutions in overcoming hurdles.
              <br />
              <br />
              Know more about our process by clicking here.
            </p>
            <Link href="/about" className="btn-brand-light">
              Our Process
            </Link>
          </div>
          <div>
            <Image
              src="/images/how_we_do_it_illustration.png"
              alt="How We Do It"
              width={520}
              height={420}
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

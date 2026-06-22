import Image from "next/image";
import Link from "next/link";
import { Portfolio } from "@/components/sections/Portfolio";

const services = [
  {
    icon: "/icons/pancil.png",
    title: "Designing",
    description: "Graphic Designing · Product Designing\nWebsite & Mobile App Designing\nWireframing · Software Designing",
    isActive: false,
  },
  {
    icon: "/icons/code_icon.png",
    title: "Web Development",
    description: "Custom Web Apps\nEnterprise Solutions\nCloud Based Development",
    isActive: true,
  },
  {
    icon: "/icons/app_devlop.png",
    title: "App Development",
    description: "Android & iOS\nHybrid · Native\nProgressive · Ionic",
    isActive: false,
  },
];

const techItems = Array(8).fill({
  icon: "/icons/pancil.png",
  title: "Designing",
});

export default function TechnologiesPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="container mx-auto max-w-6xl px-4 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="font-gotham-black text-brand text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
              Where tech prowess
              <br />
              meets brainpower
            </h1>
            <p className="font-gotham-book text-brand text-lg md:text-xl mb-8 leading-relaxed">
              We at oarlock believe in providing nothing but the best; the best
              quality services, products, and the best in class technology. Our
              building capacity is well depicted in the technologies we use, from
              sketchapp, invision studio for UI UX designing to Vue.js, Node.js, MongoDB for website
              development to React - Native for mobile app development.
            </p>
          </div>
          <div>
            <Image
              src="/images/about_us_technologies.png"
              alt="Technologies Illustration"
              width={500}
              height={400}
              className="w-full h-auto"
              priority
            />
          </div>
        </div>
      </section>

      {/* Services Cards Section */}
      <section className="mt-8">
        <div className="bg-half-brand">
          <div className="container mx-auto max-w-6xl px-4 py-12">
            <div className="flex justify-center py-8">
              <div className="bg-white rounded-lg card-shadow pt-6 px-6 md:px-8 w-full max-w-4xl">
                <h2 className="font-gotham-black text-brand text-xl md:text-2xl text-center mb-8">
                  We Unleash the Power of Technology In Solutions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className={`border rounded-lg p-6 text-center transition-shadow hover:shadow-md ${
                        service.isActive ? "ring-2 ring-brand" : ""
                      }`}
                    >
                      <Image
                        src={service.icon}
                        alt={service.title}
                        width={64}
                        height={64}
                        className="mx-auto mb-4"
                      />
                      <h3 className="font-gotham-black text-brand text-lg mb-2">
                        {service.title}
                      </h3>
                      <p className="font-gotham-book text-brand text-sm whitespace-pre-line">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Grid Section 1 */}
      <section className="container mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <h2 className="font-gotham-black text-brand text-2xl mb-2">Design</h2>
          <p className="font-gotham-book text-brand text-lg">
            Fresh concepts, fresh design.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techItems.slice(0, 4).map((tech, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow"
            >
              <h3 className="font-gotham-black text-brand text-sm md:text-base">
                {tech.title}
              </h3>
              <Image
                src={tech.icon}
                alt={tech.title}
                width={48}
                height={48}
                className="w-12 h-12"
              />
            </div>
          ))}
        </div>
      </section>

      <div className="spacing-top-two"></div>

      {/* Technologies Grid Section 2 */}
      <section className="container mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8">
          <h2 className="font-gotham-black text-brand text-2xl mb-2">Design</h2>
          <p className="font-gotham-book text-brand text-lg">
            Fresh concepts, fresh design.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {techItems.slice(0, 4).map((tech, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 flex items-center justify-between hover:shadow-md transition-shadow"
            >
              <h3 className="font-gotham-black text-brand text-sm md:text-base">
                {tech.title}
              </h3>
              <Image
                src={tech.icon}
                alt={tech.title}
                width={48}
                height={48}
                className="w-12 h-12"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio Section */}
      <Portfolio />
    </div>
  );
}

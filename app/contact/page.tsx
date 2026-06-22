"use client";

import { useState } from "react";
import { PageHero } from "@/components/ui/PageHero";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="flex flex-col bg-white">
      <PageHero
        eyebrow="Contact"
        title="Let's build something together"
        description="Whether you have a product idea, need AI integration, or want to discuss our hospitality products — we'd love to hear from you."
      />

      <section className="site-container py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <h2 className="font-gotham-black text-brand text-xl mb-6">
              Get in touch
            </h2>
            <div className="space-y-5">
              <div>
                <p className="font-gotham-medium text-brand text-sm mb-1">
                  Email
                </p>
                <a
                  href="mailto:hello@oarlock.com"
                  className="font-gotham-book text-blue hover:underline"
                >
                  hello@oarlock.com
                </a>
              </div>
              <div>
                <p className="font-gotham-medium text-brand text-sm mb-1">
                  What we can help with
                </p>
                <ul className="font-gotham-book text-brand/80 text-sm space-y-1.5">
                  <li>· Custom AI agents & chatbots</li>
                  <li>· Web & mobile app development</li>
                  <li>· AI Agent Factory — idea to product</li>
                  <li>· PMS, Channel Manager & F&B products</li>
                  <li>· Cloud deployment & IT support</li>
                </ul>
              </div>
              <div>
                <p className="font-gotham-medium text-brand text-sm mb-1">
                  Founders
                </p>
                <p className="font-gotham-book text-brand/80 text-sm">
                  Abhishek Arora — Co-Founder, Business
                  <br />
                  Amit Singh — Co-Founder & CTO
                </p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-[#eef3ff] rounded-xl p-8 text-center">
                <h3 className="font-gotham-black text-brand text-xl mb-2">
                  Thank you!
                </h3>
                <p className="font-gotham-book text-brand/80">
                  We&apos;ve received your message and will get back to you
                  shortly.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#f4f7fb] rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-gotham-medium text-brand text-sm mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      className="w-full rounded-lg border border-[#e6ebf3] bg-white px-4 py-3 font-gotham-book text-brand text-sm focus:outline-none focus:ring-2 focus:ring-blue/30"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-gotham-medium text-brand text-sm mb-1.5"
                    >
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="w-full rounded-lg border border-[#e6ebf3] bg-white px-4 py-3 font-gotham-book text-brand text-sm focus:outline-none focus:ring-2 focus:ring-blue/30"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="company"
                      className="block font-gotham-medium text-brand text-sm mb-1.5"
                    >
                      Company
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      className="w-full rounded-lg border border-[#e6ebf3] bg-white px-4 py-3 font-gotham-book text-brand text-sm focus:outline-none focus:ring-2 focus:ring-blue/30"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="interest"
                      className="block font-gotham-medium text-brand text-sm mb-1.5"
                    >
                      I&apos;m interested in *
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      required
                      className="w-full rounded-lg border border-[#e6ebf3] bg-white px-4 py-3 font-gotham-book text-brand text-sm focus:outline-none focus:ring-2 focus:ring-blue/30"
                    >
                      <option value="">Select a service</option>
                      <option value="ai">AI Agents & Chatbots</option>
                      <option value="ai-factory">AI Agent Factory</option>
                      <option value="web">Web Development</option>
                      <option value="app">App Development</option>
                      <option value="hospitality">PMS / Channel Manager</option>
                      <option value="fnb">F&B Platform</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-gotham-medium text-brand text-sm mb-1.5"
                  >
                    Tell us about your project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="w-full rounded-lg border border-[#e6ebf3] bg-white px-4 py-3 font-gotham-book text-brand text-sm focus:outline-none focus:ring-2 focus:ring-blue/30 resize-y"
                    placeholder="Describe your idea, goals, and timeline..."
                  />
                </div>

                <button type="submit" className="btn-brand w-full sm:w-auto">
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

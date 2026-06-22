export interface ProductSection {
  label: string;
  title: string;
  description: string;
  image: string;
  reversed?: boolean;
  tinted?: boolean;
  highlights?: { icon: string; text: string }[];
}

export interface Product {
  slug: string;
  name: string;
  brandName?: string;
  tagline: string;
  description: string;
  features: string[];
  category: "hospitality" | "ai" | "fnb";
  icon: string;
  underOarlock: boolean;
  heroImage: string;
  heroEyebrow?: string;
  sections: ProductSection[];
}

const defaultHighlights = [
  { icon: "/icons/clock_icon.png", text: "Up & running\nin no time" },
  { icon: "/icons/clock_icon.png", text: "Easy to\nunderstand" },
  { icon: "/icons/clock_icon.png", text: "Scalable &\nreliable" },
  { icon: "/icons/clock_icon.png", text: "Built for\nyour workflow" },
];

export const products: Product[] = [
  {
    slug: "ai-agent-factory",
    name: "AI Agent Factory",
    tagline: "Where ideas become AI-powered reality",
    description:
      "Our in-house AI platform that takes your product idea and transforms it into a working solution — complete with custom AI agents, chatbots, and orchestration layers. Built and operated under the Oarlock domain.",
    features: [
      "Idea-to-product pipeline with AI at the core",
      "Custom AI agents tailored to your workflow",
      "AI orchestrator connecting multiple models",
      "UI/UX design, development & deployment included",
      "End-to-end delivery under one roof",
    ],
    category: "ai",
    icon: "/icons/ai.png",
    underOarlock: true,
    heroImage: "/images/undraw_portfolio_update_nqhs.png",
    heroEyebrow: "Oarlock Product",
    sections: [
      {
        label: "Key Functionalities",
        title: "From idea to intelligent product",
        description:
          "AI Agent Factory is our signature process — we take your rough concept, design the UI/UX, build the product, embed custom AI agents and chatbots, and deploy it to production. All under one roof.",
        image: "/images/product_ils.png",
        tinted: true,
      },
      {
        label: "Building the MVP",
        title: "See your idea come to life",
        description:
          "We dive into product design, build wireframes and prototypes, integrate AI features, and polish every detail. Testing and iteration continues until your product is ready for real users.",
        image: "/images/see_what_learrn.png",
        reversed: true,
        highlights: defaultHighlights,
      },
      {
        label: "AI Orchestration",
        title: "Smart agents that work together",
        description:
          "Our orchestration layer connects multiple AI models, APIs, and tools — routing tasks to the right agent at the right time. Not just a chatbot, a complete intelligent system built for your business.",
        image: "/images/about_us_brainpower.png",
        tinted: true,
      },
    ],
  },
  {
    slug: "pms",
    name: "Property Management System",
    brandName: "Separate brand · Hospitality",
    tagline: "Complete property management for modern hotels",
    description:
      "A full-featured PMS built for hotels and hospitality businesses — manage reservations, housekeeping, billing, and guest experience from one platform.",
    features: [
      "Reservation & booking management",
      "Housekeeping & room status tracking",
      "Billing, invoicing & reporting",
      "Guest profile & communication tools",
      "Multi-property support",
    ],
    category: "hospitality",
    icon: "/icons/software_development_icon.png",
    underOarlock: false,
    heroImage: "/images/product_ils.png",
    heroEyebrow: "Hospitality Product",
    sections: [
      {
        label: "Key Functionalities",
        title: "Everything your hotel needs in one place",
        description:
          "Manage reservations, room inventory, housekeeping schedules, and guest communications from a single dashboard — designed for front desk, management, and operations teams.",
        image: "/images/product_ils.png",
        tinted: true,
      },
      {
        label: "Guest Experience",
        title: "Delight guests from check-in to check-out",
        description:
          "Streamlined check-in, personalised guest profiles, automated communications, and seamless billing — so your team focuses on hospitality, not paperwork.",
        image: "/images/iphon_left.png",
        reversed: true,
        highlights: defaultHighlights,
      },
    ],
  },
  {
    slug: "channel-manager",
    name: "Channel Manager",
    brandName: "Separate brand · Hospitality",
    tagline: "Sync inventory across all booking channels",
    description:
      "Distribute your room inventory across OTAs, booking engines, and direct channels — with real-time sync, rate management, and zero overbookings.",
    features: [
      "Real-time OTA synchronisation",
      "Centralised rate & availability control",
      "Overbooking prevention",
      "Multi-channel analytics dashboard",
      "Integration with PMS systems",
    ],
    category: "hospitality",
    icon: "/icons/code_icon.png",
    underOarlock: false,
    heroImage: "/images/product_ils.png",
    heroEyebrow: "Hospitality Product",
    sections: [
      {
        label: "Key Functionalities",
        title: "One dashboard for all your channels",
        description:
          "Connect Booking.com, Expedia, Airbnb, and your direct booking engine — update rates and availability once, sync everywhere instantly.",
        image: "/images/product_ils.png",
        tinted: true,
      },
      {
        label: "Zero Overbookings",
        title: "Real-time sync you can trust",
        description:
          "Every booking, cancellation, and rate change syncs in real time across all channels. No more manual updates, no more double bookings.",
        image: "/images/how_we_do_it_illustration.png",
        reversed: true,
        highlights: defaultHighlights,
      },
    ],
  },
  {
    slug: "f-and-b",
    name: "F&B Platform",
    brandName: "Separate brand · Food & Beverage",
    tagline: "Digital ordering & management for F&B businesses",
    description:
      "A complete food and beverage management platform — from digital menus and online ordering to kitchen operations and delivery management.",
    features: [
      "Digital menu & online ordering",
      "Kitchen display & order management",
      "Delivery & takeaway integration",
      "Inventory & supplier management",
      "Customer loyalty & analytics",
    ],
    category: "fnb",
    icon: "/icons/app_devlop.png",
    underOarlock: false,
    heroImage: "/images/undraw_portfolio_update_nqhs.png",
    heroEyebrow: "F&B Product",
    sections: [
      {
        label: "Key Functionalities",
        title: "Run your F&B business digitally",
        description:
          "Digital menus, online ordering, kitchen display systems, and delivery management — everything your restaurant or café needs to operate efficiently.",
        image: "/images/product_ils.png",
        tinted: true,
      },
      {
        label: "Customer Experience",
        title: "Ordering made simple for your customers",
        description:
          "Beautiful digital menus, easy online ordering, order tracking, and loyalty rewards — keep customers coming back with a seamless experience.",
        image: "/images/see_what_learrn.png",
        reversed: true,
        highlights: defaultHighlights,
      },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

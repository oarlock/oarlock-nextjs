export interface CaseStudySection {
  label: string;
  title: string;
  description: string;
  image: string;
  reversed?: boolean;
  tinted?: boolean;
}

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  industry: string;
  services: string[];
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  image: string;
  heroEyebrow?: string;
  sections: CaseStudySection[];
  featured?: boolean;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "ceebalq-social-club",
    title: "Ceeblaq Social Club — Website & Platform",
    client: "Ceeblaq Social Club",
    industry: "Social / Community",
    services: ["UI/UX Design", "Web Development", "Ongoing Support"],
    summary:
      "A full website redesign and platform build for a US-based social club — from concept exploration to launch and ongoing support.",
    challenge:
      "The client wasn't fully sure about the concept they wanted. They needed a partner who could bring multiple ideas to the table, guide technology choices, and deliver a site that runs efficiently.",
    solution:
      "We presented several layout and colour palette options, built a custom platform tailored to their community needs, and provided guidance on additional software required for smooth operation.",
    results: [
      "Multiple design concepts delivered before development",
      "Launched website with efficient, scalable architecture",
      "Ongoing post-launch support and maintenance",
      "Client plans to engage for future tech projects",
    ],
    image: "/images/project_one.png",
    heroEyebrow: "Client Project · USA",
    featured: true,
    sections: [
      {
        label: "The Challenge",
        title: "From uncertainty to a clear vision",
        description:
          "The client wasn't fully sure about the concept they wanted. They needed a partner who could bring multiple ideas to the table, guide technology choices, and deliver a site that runs efficiently.",
        image: "/images/about_us_illustration.png",
        tinted: true,
      },
      {
        label: "Our Solution",
        title: "Design exploration before a single line of code",
        description:
          "We presented several layout and colour palette options, built a custom platform tailored to their community needs, and provided guidance on additional software required for smooth operation.",
        image: "/images/project_one.png",
        reversed: true,
      },
      {
        label: "The Results",
        title: "A platform that grows with the community",
        description:
          "The launched website exceeded expectations with scalable architecture, ongoing support, and a foundation ready for future features as the community grows.",
        image: "/images/how_we_do_it_illustration.png",
        tinted: true,
      },
    ],
  },
  {
    slug: "saas-mvp-ai-chatbot",
    title: "SaaS MVP with AI Chatbot Integration",
    client: "SaaS Startup, USA",
    industry: "Technology / SaaS",
    services: [
      "Product Design",
      "Full-Stack Development",
      "AI Chatbot",
      "Cloud Deployment",
    ],
    summary:
      "Turned a rough product idea into a polished MVP with an embedded AI chatbot, clean UI, and scalable cloud deployment.",
    challenge:
      "The startup had a product vision but no technical team. They needed an MVP fast — with AI features that would differentiate them in the market.",
    solution:
      "We handled UI/UX design, agile development with regular demos, integrated a custom AI chatbot trained on their domain, and deployed to cloud with monitoring.",
    results: [
      "MVP launched on schedule",
      "Custom AI chatbot integrated into core product flow",
      "Clean, scalable architecture ready for growth",
      "Product exceeded client expectations at launch",
    ],
    image: "/images/project_one.png",
    heroEyebrow: "SaaS · AI Integration",
    featured: true,
    sections: [
      {
        label: "The Challenge",
        title: "A vision without a technical team",
        description:
          "The startup had a product vision but no technical team. They needed an MVP fast — with AI features that would differentiate them in the market.",
        image: "/images/about_us_technologies.png",
        tinted: true,
      },
      {
        label: "Our Solution",
        title: "MVP with AI built in from day one",
        description:
          "We handled UI/UX design, agile development with regular demos, integrated a custom AI chatbot trained on their domain, and deployed to cloud with monitoring.",
        image: "/images/product_ils.png",
        reversed: true,
      },
      {
        label: "The Results",
        title: "Launched on time, exceeded expectations",
        description:
          "The MVP launched on schedule with a custom AI chatbot in the core product flow, clean scalable architecture, and a product that exceeded client expectations.",
        image: "/images/see_what_learrn.png",
        tinted: true,
      },
    ],
  },
  {
    slug: "hospitality-digital-platform",
    title: "Hospitality Digital Platform",
    client: "Hospitality Group",
    industry: "Hospitality",
    services: [
      "PMS Integration",
      "Channel Manager",
      "Web & Mobile App",
      "Cloud Deployment",
    ],
    summary:
      "End-to-end digital platform for a hospitality group — connecting PMS, channel management, and guest-facing apps.",
    challenge:
      "Managing bookings across multiple OTAs with manual processes led to overbookings, rate inconsistencies, and poor guest experience.",
    solution:
      "We built and integrated our PMS and Channel Manager products with a guest-facing web app — real-time sync, unified dashboard, and automated workflows.",
    results: [
      "Zero overbookings after channel manager integration",
      "Unified rate management across all channels",
      "Improved guest booking experience",
      "Operations team saved hours of manual work daily",
    ],
    image: "/images/product_ils.png",
    heroEyebrow: "Hospitality · Our Products",
    sections: [
      {
        label: "The Challenge",
        title: "Manual processes causing costly mistakes",
        description:
          "Managing bookings across multiple OTAs with manual processes led to overbookings, rate inconsistencies, and poor guest experience.",
        image: "/images/how_we_do_it_illustration.png",
        tinted: true,
      },
      {
        label: "Our Solution",
        title: "Integrated PMS + Channel Manager + Guest App",
        description:
          "We built and integrated our PMS and Channel Manager products with a guest-facing web app — real-time sync, unified dashboard, and automated workflows.",
        image: "/images/iphon_left.png",
        reversed: true,
      },
      {
        label: "The Results",
        title: "Operations transformed, guests delighted",
        description:
          "Zero overbookings, unified rate management, improved guest experience, and the operations team saving hours of manual work every day.",
        image: "/images/product_ils.png",
        tinted: true,
      },
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}

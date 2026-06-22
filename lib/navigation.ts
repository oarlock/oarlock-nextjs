export const mainNavLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/products", label: "Products" },
] as const;

export const footerLinks = {
  company: [
    { href: "/about", label: "About Us" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/products", label: "Our Products" },
    { href: "/contact", label: "Contact" },
  ],
  services: [
    { href: "/services", label: "AI & Agents" },
    { href: "/services", label: "Web Development" },
    { href: "/services", label: "App Development" },
    { href: "/services", label: "Cloud & Deployment" },
  ],
  products: [
    { href: "/products/ai-agent-factory", label: "AI Agent Factory" },
    { href: "/products/pms", label: "PMS" },
    { href: "/products/channel-manager", label: "Channel Manager" },
    { href: "/products/f-and-b", label: "F&B Platform" },
  ],
};

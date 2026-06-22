export interface Founder {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export const founders: Founder[] = [
  {
    name: "Abhishek Arora",
    role: "Co-Founder · Business & Operations",
    bio: "Leads business strategy, client relationships, and operations — ensuring every project aligns with client goals and delivers real business value.",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=700&fit=crop&crop=face",
  },
  {
    name: "Amit Singh",
    role: "Co-Founder & CTO",
    bio: "Heads technology, product architecture, and AI engineering — turning ideas into scalable products with clean code and intelligent features.",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=700&fit=crop&crop=face",
  },
];

export const aboutStory = {
  title: "Personifying ideas into products",
  intro:
    "Oarlock is a full-stack technology company that helps businesses go from idea to launched product — with UI/UX design, development, AI integration, and deployment handled by one team.",
  origin:
    "We started with a mission to digitise industries that needed modern, reliable software. Today, we build client products, run our own product brands, and power AI-driven solutions through our AI Agent Factory — all under the Oarlock umbrella.",
};

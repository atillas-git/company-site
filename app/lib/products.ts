export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  summary: string;
  url: string;
};

export const products: Product[] = [
  {
    slug: "Scenara",
    name: "Scenara",
    category: "AI tools",
    description:
      "AI prompt registry for keeping styles consistent across your ai based workflows.",
    summary:
      "Assistants, eval harnesses, and workflow integrations built for day-to-day engineering—not demos.",
    url: "https://aijson-generator.web.app/",
  },
  {
    slug: "background.js",
    name: "Background.js",
    category: "Open source",
    description:
      "Database independent extendible background jobs and queueing system for your web applications.",
    summary:
      "Background jobs for your web applications.",
    url: "https://backgroundjs.com",
  },
  {
    slug: "Cloak",
    name: "Cloak",
    category: "Security",
    description:
      "Secure and scalable secrets management for your web applications with multiple language support.",
    summary:
      "Secure and scalable secrets management for your web applications with multiple language support.",
    url: "https://cloak-dev-cloud.web.app/",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export type Product = {
  slug: string;
  name: string;
  category: string;
  description: string;
  summary: string;
  url: string;
  icon?: React.ReactNode;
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
    url: "https://scenara-dev.web.app",
  },
  {
    slug:"pulse",
    name:"PulseMQ",
    category:"Open Source",
    description:"A http and sse based high performance lightweight message broker that supports multiple databases.",
    summary:"Publish JSON over HTTP. Stream work over SSE. Keep durable messages in SQLite or Postgres. PulseMQ gives teams reliable queue semantics without a heavyweight broker.",
    url:"https://pulse--delta-labs-c9c3b.us-east4.hosted.app",
  },
  {
    slug: "Cloak",
    name: "Cloak",
    category: "Security",
    description:
      "Secure and scalable secrets management for your web applications with multiple language support.",
    summary:
      "Secure and scalable secrets management for your web applications with multiple language support.",
    url: "https://cloak-dev-cloud.web.app",
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

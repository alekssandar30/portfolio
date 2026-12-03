import { person } from "@/data/person";

export const siteConfig = {
  name: `${person.name} · ${person.title}`,
  shortName: person.name,
  defaultTitle: `${person.name} · ${person.title}`,
  description:
    "Senior software engineer, AI-native. 7+ years building production systems for banking, healthcare, fintech and industrial clients in Europe and the US, with my deepest experience in C#/.NET.",
  url: import.meta.env.SITE,
  ogImage: "/og.png",
} as const;

export function absoluteUrl(path: string, site = siteConfig.url) {
  return new URL(path, site).toString();
}

import type { Metadata } from "next";
export const site = {
  name: "NovaHelm Studios",
  url: "https://novahelmstudios.com",
  email: "contact@novahelmstudios.com",
  game: {
    title: "Stillness Below",
    url: "/games/stillness-below/",
    store: "https://novahelmstudios.itch.io/stillness-below",
    status: "In development",
    release: "To be announced",
  },
  socials: [
    { label: "itch.io", url: "https://novahelmstudios.itch.io/" },
    { label: "YouTube", url: "https://www.youtube.com/@NovahelmStudios" },
    { label: "Instagram", url: "https://www.instagram.com/novahelmstudios/" },
  ],
};
export const navigation = [
  { name: "Home", href: "/" },
  { name: "Games", href: "/games/" },
  { name: "Studio", href: "/studio/" },
  { name: "Media", href: "/media/" },
  { name: "Contact", href: "/contact/" },
];
export function pageMeta(
  title: string,
  description: string,
  path: string,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} — NovaHelm Studios`,
      description,
      url: path,
      images: ["/social-card.png"],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/social-card.png"],
    },
  };
}
export type NewsEntry = {
  title: string;
  date: string;
  category: string;
  image: string;
  summary: string;
  url: string;
};
// Add only published, dated studio updates. External articles keep their original URLs.
export const news: NewsEntry[] = [];

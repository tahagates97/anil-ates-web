import { profile } from "./profile";

export const site = {
  locale: "tr",
  robots: "noindex, nofollow",
  themeColor: "#F5F3ED",
  title: `${profile.name} — ${profile.role}`,
  description: profile.metaDescription,
  notFoundTitle: `Sayfa bulunamadı — ${profile.name}`,
  notFoundDescription: "Aradığınız sayfa mevcut değil.",
} as const;

export const fontPreloads = [
  "/fonts/cormorant-garamond-500-latin.woff2",
  "/fonts/cormorant-garamond-500-latin-ext.woff2",
  "/fonts/manrope-latin.woff2",
  "/fonts/manrope-latin-ext.woff2",
] as const;

import type { MetadataRoute } from "next";

import { actionLandingPages } from "@/lib/action-pages";

const routes = [
  "",
  "/about-tj",
  "/policy",
  "/cd-24",
  "/media",
  "/events",
  "/volunteer",
  "/donate",
  "/campaign-merch",
  "/contact",
  "/take-action",
  ...actionLandingPages.map((page) => `/action/${page.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://electtj.com";

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "weekly",
    priority: route === "" ? 1 : route.startsWith("/action/") ? 0.72 : 0.82,
  }));
}

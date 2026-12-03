import type { MetadataRoute } from "next";
import { SITE } from "@/data/portfolio";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${SITE.domain}`;
  const routes = ["", "/design", "/music", "/voice", "/about"];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date("2025-12-01"),
  }));
}

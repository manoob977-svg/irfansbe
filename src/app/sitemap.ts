import type { MetadataRoute } from "next";
import { getBloggerPostsAsync } from "@/lib/blogger";
import { SITE_CONFIG } from "@/lib/site-config";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const coreRoutes = [
    "",
    "/guides/canal-cross-section-excel",
    "/guides/canal-cross-section-autocad",
    "/guides/canal-water-discharge-velocity-area",
    "/guides/level-book-surveying-excel",
    "/tools",
    "/tools/lead-rate-schedule-calculator",
    "/video-tutorials",
    "/glossary",
    "/mcqs",
    "/archive",
    "/search",
    "/about",
    "/contact",
    "/disclaimer",
    "/privacy-policy",
  ].map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: now,
    changeFrequency: route.includes("guides") ? ("monthly" as const) : ("weekly" as const),
    priority: route === "" || route === "/guides/canal-cross-section-excel" ? 1.0 : 0.85,
  }));

  const postRoutes = (await getBloggerPostsAsync()).map((post) => ({
    url: `${SITE_CONFIG.url}/posts/${post.slug}`,
    lastModified: new Date(post.updated || post.published),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...coreRoutes, ...postRoutes];
}

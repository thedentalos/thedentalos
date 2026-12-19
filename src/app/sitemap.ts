import type { MetadataRoute } from "next";
import { blogPosts } from "@/config/blog-posts";
import { caseStudies } from "@/config/case-studies";
import { serviceLocations } from "@/config/locations";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/services",
    "/how-it-works",
    "/pricing",
    "/about",
    "/contact",
    "/blog",
    "/privacy",
    ...(caseStudies.length ? ["/results"] : []),
    ...serviceLocations.map(({ slug }) => `/dental-clinic-marketing/${slug}`),
  ];

  // Only add lastModified when an actual content revision date is available.
  return [
    ...staticPaths.map((path) => ({ url: new URL(path, siteConfig.url).href })),
    ...blogPosts.map(({ slug, date }) => ({
      url: new URL(`/blog/${slug}`, siteConfig.url).href,
      lastModified: new Date(date),
    })),
  ];
}

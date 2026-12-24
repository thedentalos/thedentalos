export const revalidate = 300;
import type { MetadataRoute } from "next";
import { allPosts } from "@/config/journal";
import { caseStudies } from "@/config/case-studies";
import { serviceLocations } from "@/config/locations";
import { siteConfig } from "@/config/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogPosts = await allPosts();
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

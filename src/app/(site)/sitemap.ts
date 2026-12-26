import { MetadataRoute } from "next";
import { getSortedPostsData } from "@/lib/posts";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://forgedigitalesolutions.com";
  const posts = await getSortedPostsData();

  const mainRoute = {
    url: `${baseUrl}`,
    lastModified: new Date("2026-05-19"),
    changeFrequency: "monthly" as const,
    priority: 1,
  };

  const blogRoute = {
    url: `${baseUrl}/blog`,
    lastModified: new Date("2026-10-02"),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  };

  const legalRoutes = ["/cgv", "/mentions-legales", "/confidentialite"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date("2026-07-19"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }),
  );

  const estranRoutes = ["/estran/confidentialite", "/estran/assistance"].map(
    (route) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date("2026-11-13"),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    }),
  );

  const newsletterRoute = {
    url: `${baseUrl}/newsletter`,
    lastModified: new Date("2026-10-13"),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  };

  const servicePages = [
    { route: "/creation-site-web", lastModified: "2026-12-26" },
    { route: "/site-internet-mariage", lastModified: "2026-12-26" },
    { route: "/developpeur-medoc", lastModified: "2026-06-02" },
    { route: "/maintenance-site-web", lastModified: "2026-08-23" },
    { route: "/zone-intervention", lastModified: "2026-12-26" },
    { route: "/services/agent-ready", lastModified: "2026-09-28" },
    { route: "/installation-linux", lastModified: "2026-09-07" },
    { route: "/montage-pc", lastModified: "2026-09-07" },
    { route: "/faq", lastModified: "2026-09-07" },
    { route: "/rendez-vous-saint-laurent-medoc", lastModified: "2026-09-07" },
    { route: "/creation-site-web-bassin-arcachon", lastModified: "2026-12-21" },
    { route: "/site-internet-artisan-medoc", lastModified: "2026-09-08" },
    { route: "/creation-site-internet-medoc", lastModified: "2026-09-07" },
    { route: "/outils", lastModified: "2026-10-18" },
  ].map(
    ({ route, lastModified }) => ({
      url: `${baseUrl}${route}`,
      lastModified: new Date(lastModified),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }),
  );

  const blogRoutes = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.id}`,
    lastModified: new Date(post.lastModified || post.date),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [
    mainRoute,
    ...servicePages,
    blogRoute,
    newsletterRoute,
    ...legalRoutes,
    ...estranRoutes,
    ...blogRoutes,
  ].map((r) => ({ ...r, url: r.url.endsWith("/") ? r.url : `${r.url}/` }));
}

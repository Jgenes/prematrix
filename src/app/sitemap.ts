import type { MetadataRoute } from "next";

const siteUrl = "https://primematrix.co.tz";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/mining",
    "/cyber",
    "/data",
    "/engineering",
    "/software",
    "/fintech",
    "/platform",
    "/training",
    "/insights",
    "/contact",
    "/blog",
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : route === "/contact" ? 0.9 : 0.7,
  }));
}

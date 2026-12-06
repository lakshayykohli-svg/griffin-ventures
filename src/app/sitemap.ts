import type { MetadataRoute } from "next";
import { getConferences } from "@/lib/cmsService";

export const dynamic = "force-static";

const BASE_URL = "https://lakshayykohli-svg.github.io/griffin-ventures";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const conferences = await getConferences();

  return [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    ...conferences.map((conf) => ({
      url: `${BASE_URL}/conferences/${conf.slug}/`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}

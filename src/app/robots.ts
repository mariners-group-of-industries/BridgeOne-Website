import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/companyData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${COMPANY_INFO.siteUrl}/sitemap.xml`,
  };
}

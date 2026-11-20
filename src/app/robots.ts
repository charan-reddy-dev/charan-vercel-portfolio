import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// AI / agentic crawlers are welcome; a verified machine-readable profile lives at /llms.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: ["GPTBot", "ClaudeBot", "PerplexityBot", "Google-Extended"], allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}

import type { APIRoute } from "astro";
import { getSitemapSections } from "../utils/sitemap";

// /sitemap.xml for search engines and AI crawlers: every indexable page,
// service, case study and blog post, with lastmod and featured images.
// The readable version for people is /sitemap/.
const xmlEscape = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export const GET: APIRoute = async ({ site }) => {
  const sections = await getSitemapSections(site?.origin, { includeUnlisted: true });
  const body = sections
    .map(({ label, entries }) =>
      [
        `  <!-- ${label} -->`,
        ...entries.map(({ url, lastmod, image }) =>
          [
            "  <url>",
            `    <loc>${xmlEscape(url)}</loc>`,
            lastmod && `    <lastmod>${lastmod}</lastmod>`,
            image &&
              `    <image:image>\n      <image:loc>${xmlEscape(image)}</image:loc>\n    </image:image>`,
            "  </url>",
          ]
            .filter(Boolean)
            .join("\n"),
        ),
      ].join("\n"),
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};

import { getCollection } from "astro:content";
import { sitemapLastmod } from "../../scripts/sitemap-lastmod.mjs";

// Single source for /sitemap.xml (crawlers) and /sitemap/ (people): every
// indexable URL, grouped by section. New .astro pages and new posts are picked
// up automatically; pages that send `noindex` must be listed in NOINDEX.
const NOINDEX = new Set(["/404/"]);
// Indexable but deliberately unlinked pages (e.g. the time tracker sales page):
// listed in /sitemap.xml for crawlers, left off the human /sitemap/ page.
const UNLISTED = new Set(["/employee-time-tracker/"]);
const CORE_ORDER = ["/", "/about/", "/contact/", "/case-studies/", "/testimonials/", "/blog/"];
const LEGAL = ["/privacy-policy/", "/terms/"];
// Local landing pages (e.g. /remote-it-support-california/, /remote-it-support-london/).
const isServiceArea = (path: string) => path.startsWith("/remote-it-support-");
const NAMES: Record<string, string> = {
  "/": "Home",
  "/about/": "About Mushfiqur Rahman",
  "/contact/": "Contact",
  "/case-studies/": "Case studies",
  "/testimonials/": "Client testimonials",
  "/blog/": "Blog",
  "/privacy-policy/": "Privacy policy",
  "/terms/": "Terms of service",
  "/sitemap/": "Sitemap",
  "/remote-it-support-california/": "Remote IT support in California",
  "/remote-it-support-london/": "Remote IT support in London",
  "/remote-it-support-riyad/": "Remote IT support in Riyadh (Arabic)",
  "/remote-it-support-dubai/": "Remote IT support in Dubai (Arabic)",
};

export type SitemapEntry = {
  url: string;
  name: string;
  lastmod?: string;
  image?: string;
  description?: string;
};
export type SitemapSection = { label: string; entries: SitemapEntry[] };

const pagePaths = Object.keys(import.meta.glob("../pages/**/*.astro"))
  .filter((file) => !file.includes("["))
  .map((file) =>
    file
      .replace(/^\.\.\/pages/, "")
      .replace(/\.astro$/, "")
      .replace(/\/index$/, "")
      .concat("/")
      .replace(/^\/?/, "/"),
  )
  .filter((path) => !NOINDEX.has(path));

const titleCase = (slug: string) =>
  slug
    .split("-")
    .map((w) => (w === "365" ? w : w[0].toUpperCase() + w.slice(1)))
    .join(" ")
    .replace(/\bIt\b/, "IT")
    .replace(/\bMicrosoft 365\b/, "Microsoft 365");

export async function getSitemapSections(
  origin = "https://itsupportbee.com",
  { includeUnlisted = false } = {},
): Promise<SitemapSection[]> {
  const listed = (path: string) => includeUnlisted || !UNLISTED.has(path);
  const abs = (path: string) => new URL(path, origin).href;
  // W3C datetime, whole seconds. Omitted when no trustworthy date exists.
  const lastmod = (url: string) =>
    sitemapLastmod(url)?.replace(/\.\d{3}Z$/, "Z");
  const page = (path: string): SitemapEntry => {
    const url = abs(path);
    const name =
      NAMES[path] ??
      titleCase(path.split("/").filter(Boolean).pop() ?? "Page");
    return { url, name, lastmod: lastmod(url) };
  };
  const posts = (await getCollection("blog")).sort(
    (a, b) => Date.parse(b.data.pubDate) - Date.parse(a.data.pubDate),
  );
  const post = (p: (typeof posts)[number]): SitemapEntry => {
    const url = abs(`/blog/${p.id}/`);
    return {
      url,
      name: p.data.title,
      description: p.data.description,
      lastmod: lastmod(url),
      image: p.data.image ? abs(p.data.image) : undefined,
    };
  };
  const order = (list: string[]) => (a: string, b: string) =>
    (list.indexOf(a) + 1 || 99) - (list.indexOf(b) + 1 || 99) ||
    a.localeCompare(b);
  const sections: SitemapSection[] = [
    {
      label: "Main pages",
      entries: pagePaths
        .filter((p) => CORE_ORDER.includes(p))
        .sort(order(CORE_ORDER))
        .map(page),
    },
    {
      label: "Services",
      entries: pagePaths
        .filter((p) => p.startsWith("/services/"))
        .sort()
        .map(page),
    },
    {
      label: "Service areas",
      entries: pagePaths.filter(isServiceArea).sort().map(page),
    },
    {
      label: "Case studies",
      entries: posts.filter((p) => p.data.caseStudy).map(post),
    },
    {
      label: "Blog posts",
      entries: posts.filter((p) => !p.data.caseStudy).map(post),
    },
    {
      label: "Other pages",
      entries: pagePaths
        .filter(
          (p) =>
            !CORE_ORDER.includes(p) &&
            !p.startsWith("/services/") &&
            !isServiceArea(p) &&
            !LEGAL.includes(p) &&
            listed(p),
        )
        .sort()
        .map(page),
    },
    {
      label: "Legal",
      entries: pagePaths
        .filter((p) => LEGAL.includes(p))
        .sort()
        .map(page),
    },
  ];
  return sections.filter((s) => s.entries.length);
}

import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import vm from "node:vm";

const read = (path) => readFileSync(`dist/${path}`, "utf8");
const home = read("index.html");
assert.match(
  home,
  /<link[^>]+rel="canonical"[^>]+href="https:\/\/itsupportbee.com\/"/,
);
assert.match(home, /<meta[^>]+name="description"/);
assert.match(home, /<title>Email Migration &amp; Remote IT Support/);
const schemas = [
  ...home.matchAll(
    /<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g,
  ),
].flatMap((m) => {
  const value = JSON.parse(m[1]);
  return value["@graph"] ?? [value];
});
for (const type of [
  "Organization",
  "Person",
  "WebSite",
  "WebPage",
  "Service",
  "FAQPage",
]) {
  assert(
    schemas.some((s) => [].concat(s["@type"]).includes(type)),
    `Missing ${type}`,
  );
}
assert(
  schemas.find((s) => [].concat(s["@type"]).includes("Organization")).sameAs
    .length > 0,
);
// One Service entry on the home page for each service in services.json.
const serviceCount = JSON.parse(
  readFileSync(new URL("../src/data/services.json", import.meta.url), "utf8"),
).length;
assert.equal(
  schemas.filter((s) => s["@type"] === "Service").length,
  serviceCount,
);
// robots.txt allows all crawlers and lists the sitemap. No Content-Signal line:
// Bing Webmaster Tools reports it as an error.
const robots = read("robots.txt");
assert.match(robots, /^User-agent: \*\r?\nAllow: \/$/m);
assert.match(robots, /^Sitemap: https:\/\/itsupportbee\.com\/sitemap\.xml$/m);
assert.doesNotMatch(robots, /Content-Signal/);
assert.match(read("llms.txt"), /https:\/\/itsupportbee.com\/contact/);
const markdown = read("index.md");
assert.match(markdown, /^# Email Migration & Remote IT Support/);
assert.match(markdown, /## Frequently asked questions/);
assert(
  !readdirSync("dist").some((name) => /^sitemap-.+\.xml$/.test(name)),
  "Only /sitemap.xml should be published",
);
for (const name of ["sitemap.xml"]) {
  const xml = read(name);
  assert.match(xml, /<urlset /, "sitemap.xml must list URLs directly");
  const urls = [...xml.matchAll(/<url>(.*?)<\/url>/gs)];
  assert(urls.length > 0);
  for (const [, item] of urls) {
    const lastmod = item.match(/<lastmod>(.*?)<\/lastmod>/)?.[1];
    // lastmod is omitted when no trustworthy date exists; when present it must be valid.
    if (lastmod) {
      assert(Number.isFinite(Date.parse(lastmod)), `Invalid lastmod: ${item}`);
      assert(Date.parse(lastmod) <= Date.now(), `Future lastmod: ${lastmod}`);
    }
    assert(
      !item.includes("index.md"),
      "Markdown alternate should not be an indexable page",
    );
  }
}
// Per-page FAQ schema from each post's "Common questions" section.
const spf = read("blog/spf-dkim-dmarc-setup-small-business/index.html");
assert.match(spf, /"@type":"FAQPage"/, "Blog FAQ section should publish FAQPage");
assert.match(read("services/email-migration/index.html"), /"@type":"FAQPage"/);
// llms.txt lists every post; sitemap.xml lists every page, post and case study.
const llms = read("llms.txt");
const sitemap = read("sitemap.xml");
for (const page of readdirSync("dist/blog", { withFileTypes: true })) {
  if (!page.isDirectory()) continue;
  const url = `https://itsupportbee.com/blog/${page.name}/`;
  assert(llms.includes(url), `llms.txt is missing ${url}`);
  assert(sitemap.includes(`<loc>${url}</loc>`), `sitemap is missing ${url}`);
}
for (const path of ["", "about/", "contact/", "blog/", "case-studies/", "testimonials/", "services/email-migration/"])
  assert(sitemap.includes(`<loc>https://itsupportbee.com/${path}</loc>`), `sitemap is missing /${path}`);
assert(!sitemap.includes("/404/"), "noindex pages stay out of the sitemap");
assert.doesNotMatch(read("testimonials/index.html"), /Client name|noindex/, "testimonials page shows real clients only");
assert(existsSync("dist/sitemap/index.html"), "HTML sitemap for people");
// Optional agent endpoints, checked only when they are part of the build.
if (existsSync("dist/.well-known/mcp/server-card.json")) {
  const card = JSON.parse(read(".well-known/mcp/server-card.json"));
  assert.equal(card.transport.endpoint, "https://itsupportbee.com/mcp");
  assert.equal(card.capabilities.tools.listChanged, false);
  assert(existsSync("dist/mcp.php"));
  assert(existsSync("dist/agent-home.php"));
  assert.match(read(".htaccess"), /RewriteRule.*agent-home\.php/);
}
// Removed services stay removed: only a redirect page is left at the old address.
for (const slug of ["seo", "mobile-app-development", "social-media-management", "video-editing"])
  assert.match(read(`services/${slug}/index.html`), /http-equiv="refresh"/, `/services/${slug}/ should redirect`);
const code = read("webmcp.js");
vm.runInNewContext(code, { navigator: {} }); // Unsupported browsers must remain functional.
let tool;
vm.runInNewContext(code, {
  navigator: {
    modelContext: {
      registerTool(value) {
        tool = value;
      },
    },
  },
  fetch: async (path) => {
    assert.equal(path, "/index.md");
    return { ok: true, text: async () => markdown };
  },
});
assert.equal(tool.name, "get_service_guide");
assert.equal((await tool.execute()).content[0].text, markdown);
console.log(
  "Agent readiness build checks passed: metadata, schema, sitemap dates, discovery files, and WebMCP execution.",
);

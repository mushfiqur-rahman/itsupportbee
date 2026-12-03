import type { APIRoute } from "astro";
import intro from "../data/llms-intro.md?raw";
import { getPosts } from "../utils/posts";

// /llms.txt: a plain-language guide for AI assistants (llmstxt.org format).
// The curated intro lives in src/data/llms-intro.md; case studies and articles
// are listed from the blog collection, so every new post appears here too.
export const GET: APIRoute = async ({ site }) => {
  const origin = (site ?? new URL("https://itsupportbee.com")).origin;
  const link = (post: Awaited<ReturnType<typeof getPosts>>[number]) =>
    `- [${post.data.title}](${origin}/blog/${post.id}/): ${post.data.description}`;
  const [studies, articles] = await Promise.all([
    getPosts("case-study"),
    getPosts("blog"),
  ]);
  const text = [
    intro.trim(),
    "## Client case studies\n\nEach describes one project, not a standard timeline or price for every engagement.\n\n" +
      studies.map(link).join("\n"),
    "## Guides and articles\n\n" + articles.map(link).join("\n"),
    [
      "## Optional",
      "",
      `- [Homepage as Markdown](${origin}/index.md): Services, FAQs, and contact links.`,
      `- [All articles](${origin}/blog/): Technical guides, newest first.`,
      `- [All case studies](${origin}/case-studies/): Client project write-ups.`,
      `- [Privacy policy](${origin}/privacy-policy/): Information about handling personal data.`,
      `- [Terms of service](${origin}/terms/): Website and service terms.`,
      `- [Sitemap](${origin}/sitemap.xml): Every indexable URL with last-modified dates.`,
    ].join("\n"),
  ].join("\n\n");
  return new Response(text + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};

// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://itsupportbee.com",

  // Old WordPress-era URLs that Search Console reports as 404. The site is
  // hosted on Vercel: vercel.json sends real 301s for these, and Astro also
  // writes a static redirect page for each (meta refresh + canonical) as a
  // fallback. Keep this list and vercel.json in step.
  redirects: {
    // Services removed in December 2026.
    "/services/seo": "/services/website-development/",
    "/services/mobile-app-development": "/services/website-development/",
    "/services/social-media-management": "/",
    "/services/video-editing": "/",
    "/migrate-from-godaddy-to-office-365": "/blog/godaddy-microsoft-365-defederation/",
    "/godaddy-defederation-seamlessly": "/blog/godaddy-microsoft-365-defederation/",
    "/godaddy-to-microsoft-365-migration": "/blog/godaddy-microsoft-365-defederation/",
    "/godaddy-to-microsoft-365-migration-us": "/blog/godaddy-microsoft-365-defederation/",
    "/category/godaddy": "/blog/godaddy-microsoft-365-defederation/",
    "/services-2": "/services/remote-it-support/",
    "/services": "/services/remote-it-support/",
    "/fix-html-email-signature": "/blog/fix-html-email-signature-outlook-gmail/",
    "/fix-html-email-signature-issues": "/blog/fix-html-email-signature-outlook-gmail/",
    "/google-workspace-migration-case-study": "/blog/restructure-and-setup-google-workspace/",
    "/dream-host-to-google-workspace-email-migration": "/services/email-migration/",
    "/case-studies/case-study-dns-porkbun-hostinger-google-workspace-migration":
      "/blog/dns-porkbun-hostinger-google-workspace-migration/",
    "/porfolio": "/case-studies/",
    "/portfolio": "/case-studies/",
    "/all-project": "/case-studies/",
    "/the-importance-of-encryption-in-safeguarding-your-data-online": "/blog/",
    "/transforming-business-through-generative-ai-in-design-content-and-strategy": "/blog/",
    "/terms-conditions": "/terms/",
    "/feed": "/blog/",
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    // /sitemap.xml is built by src/pages/sitemap.xml.ts (all pages, services,
    // case studies and blog posts, with lastmod and images, styled by
    // /sitemap.xsl in browsers).
    icon(),
  ],
});

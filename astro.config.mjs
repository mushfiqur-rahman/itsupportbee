// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
  site: "https://itsupportbee.com",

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

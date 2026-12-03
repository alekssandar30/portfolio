import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

const site = process.env.SITE_URL ?? "https://aleksandar-novakovic.dev";

export default defineConfig({
  site,
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
  ],
  output: "static",
  // Canonical URLs end in "/" (Cloudflare auto-trailing-slash serves dir/index.html
  // there and 307s the slashless form), so links must match to avoid redirects.
  trailingSlash: "always",
});

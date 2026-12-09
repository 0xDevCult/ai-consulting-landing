import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";
import { SITE } from "./src/config/site";

export default defineConfig({
  site: SITE.url,
  output: "static",
  trailingSlash: "always",
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
  env: {
    schema: {
      PUBLIC_UMAMI_SRC: envField.string({ context: "client", access: "public", optional: true }),
      PUBLIC_UMAMI_WEBSITE_ID: envField.string({
        context: "client",
        access: "public",
        optional: true,
      }),
    },
  },
});

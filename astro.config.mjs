// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://rivieramaya.tech",
  // Keep the same URLs and files as the hand-written site: /events -> events.html
  build: { format: "file" },
  // Keep the HTML as written (whitespace, comments) so the output matches the old site
  compressHTML: false,
});

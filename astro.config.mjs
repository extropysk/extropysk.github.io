import icon from "astro-icon";
import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

// https://astro.build/config
export default defineConfig({
  site: "https://extropy.sk",
  integrations: [tailwind(), icon()],
});

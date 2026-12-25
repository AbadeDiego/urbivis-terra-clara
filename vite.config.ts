import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { render } from "./src/page";
export default defineConfig({
  publicDir: ".generated",
  appType: "mpa",
  plugins: [
    {
      name: "urbivis-static",
      transformIndexHtml(html) {
        const assets = JSON.parse(readFileSync(".generated/manifest.json", "utf8"));
        const { head, body } = render();
        return html
          .replace("<!--seo-->", () => head)
          .replace("<!--urbivis-->", () => body)
          .replace(/@photo\/([\w-]+\.(avif|webp))/g, (_, key) => {
            if (!assets[key]) throw Error("Imagem ausente " + key);
            return assets[key];
          });
      },
      handleHotUpdate({ file, server }) {
        if (file.endsWith(".tsx")) server.ws.send({ type: "full-reload" });
      },
    },
  ],
});

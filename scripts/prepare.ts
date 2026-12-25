import { favicon, reverseLogo } from "../src/brand";
import { mkdir, writeFile, copyFile, rm } from "node:fs/promises";
import sharp from "sharp";
import { origin } from "../src/config";
import { createHash } from "node:crypto";

const out = ".generated";
await rm(out, { recursive: true, force: true });
await mkdir(out + "/assets", { recursive: true });
const assets: Record<string, string> = {};
async function save(name: string, data: Buffer) {
  const digest = createHash("sha256").update(data).digest("hex").slice(0, 12);
  const path = "assets/" + name.replace(".", "-" + digest + ".");
  await writeFile(out + "/" + path, data);
  assets[name] = "/" + path;
}
for (const name of ["sora", "figtree"]) {
  const dir = "node_modules/@fontsource-variable/" + name;
  await copyFile(dir + "/LICENSE", out + "/" + name + "-license.txt");
  await copyFile(dir + "/files/" + name + "-latin-wght-normal.woff2", out + "/" + name + ".woff2");
}
const source = (key: string) => sharp("src/assets/" + key + ".webp");
async function photo(name: string, image: sharp.Sharp, width: number, q = 49) {
  const resized = image.resize({ width });
  await Promise.all([
    resized
      .clone()
      .avif({ quality: q, effort: 3 })
      .toBuffer()
      .then((b) => save(name + ".avif", b)),
    resized
      .webp({ quality: 76 })
      .toBuffer()
      .then((b) => save(name + ".webp", b)),
  ]);
}
// Preserve the church and the row of houses on portrait displays.
for (const key of ["cidade", "bairro-aereo", "quadras-cadastro"]) {
  const mobile =
    key === "cidade"
      ? source(key).extract({ top: 0, left: 1060, width: 640, height: 818 })
      : source(key === "bairro-aereo" ? "bairro-aereo-mobile" : key).resize(640, 818);
  await photo(key + "-sm", mobile, 640, 48);
  await photo(key, source(key), key === "cidade" ? 1923 : key === "bairro-aereo" ? 1536 : 1200, 42);
}
for (const id of ["ampliacao", "construcao", "piscina", "demolicao"])
  await photo(id, source("lote-" + id), 768, 47);
await source("cidade")
  .resize(1200, 630)
  .jpeg({ quality: 85, mozjpeg: true })
  .toFile(out + "/urbivis.jpg");
await sharp(Buffer.from(favicon))
  .resize(180)
  .png()
  .toFile(out + "/urbivis-mapa-touch.png");
await writeFile(out + "/urbivis-mapa.svg", favicon);
await writeFile(out + "/urbivis-logo-inversa.svg", reverseLogo);
await copyFile("public/urbivis-logo.svg", out + "/urbivis-logo.svg");

await writeFile(out + "/manifest.json", JSON.stringify(assets));
await writeFile(
  out + "/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: " + origin + "sitemap.xml\n",
);
await writeFile(
  out + "/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
    origin +
    "</loc></url></urlset>",
);
for (const key of ["favicon.ico", "404.html"]) await copyFile("public/" + key, out + "/" + key);

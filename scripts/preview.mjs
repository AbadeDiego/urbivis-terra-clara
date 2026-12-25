// Bundle the distribution into a single file for offline review.
import { readFileSync, writeFileSync } from "node:fs";
const read = (file) => readFileSync("dist" + file);
const types = {
  woff2: "font/woff2",
  svg: "image/svg+xml",
  ico: "image/x-icon",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};
const data = (file) =>
  "data:" + types[file.split(".").pop()] + ";base64," + read(file).toString("base64");
let html = read("/index.html").toString();
let script;
html = html
  .replace(/<script [^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/, (_, file) => {
    script = read(file).toString();
    return "";
  })
  .replace(
    /<link [^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
    (_, file) => "<style>" + read(file) + "</style>",
  )
  .replace(/<link [^>]*rel="preload"[^>]*>/g, "")
  .replace(/(?<=["'(])\/(?:assets\/)?[\w.-]+\.(?:avif|webp|png|ico|svg|woff2)(?=["')])/g, data);
if (!script || !html.includes("<style>")) throw Error("Build incompleto");
html = html.replace("</body>", () => "<script>" + script + "</script></body>");
writeFileSync(process.argv[2] || "Urbivis_Previa.html", html);

// A small, fixed distribution. Only files loaded from dist at startup can be served.
import { createServer } from "node:http";
import { readFileSync, readdirSync } from "node:fs";
import { extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync, gzipSync } from "node:zlib";

const dist = fileURLToPath(new URL("./dist/", import.meta.url));
const port = Number(process.env.PORT || 3000);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".woff2": "font/woff2",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".svg": "image/svg+xml",
};
const files = new Map();
for (const file of readdirSync(dist, { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const ext = extname(file.name);
  const type = types[ext];
  if (!type) continue;
  const path = join(file.parentPath, file.name);
  const url = "/" + relative(dist, path).split(sep).join("/");
  const identity = readFileSync(path);
  const versions = { identity };
  if ([".html", ".css", ".js", ".svg", ".xml", ".txt", ".json"].includes(ext)) {
    versions.br = brotliCompressSync(identity);
    versions.gzip = gzipSync(identity);
  }
  const cache = url.startsWith("/assets/")
    ? "public, max-age=31536000, immutable"
    : [".woff2", ".ico", ".png", ".svg", ".jpg"].includes(ext)
      ? "public, max-age=86400"
      : "no-cache";
  files.set(url, { type, cache, versions });
}
if (!files.has("/index.html") || !files.has("/404.html"))
  throw Error("Build incompleto. Execute npm run build.");
files.set("/", files.get("/index.html"));
files.set("/healthz", {
  type: types[".txt"],
  cache: "no-store",
  versions: { identity: Buffer.from("ok\n") },
});

function selectEncoding(accept, versions) {
  const preferences = new Map();
  for (const item of accept.toLowerCase().split(",")) {
    const [name, param] = item.trim().split(/\s*;\s*/);
    const weight = param ? Number(param.replace(/^q=/, "")) : 1;
    preferences.set(name, weight);
  }
  let selected,
    best = 0;
  for (const coding of ["br", "gzip", "identity"]) {
    if (!versions[coding]) continue;
    const weight =
      preferences.get(coding) ??
      (coding === "identity" ? (preferences.get("*") === 0 ? 0 : 1) : (preferences.get("*") ?? 0));
    if (weight > best) {
      selected = coding;
      best = weight;
    }
  }
  return selected;
}
const server = createServer((req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  const path = req.url.split("?")[0];
  const found = files.get(path);
  const { type, cache, versions } = found ?? files.get("/404.html");
  const encoding = selectEncoding(req.headers["accept-encoding"] ?? "", versions);
  res.setHeader("Vary", "Accept-Encoding");
  if (!encoding) {
    res.writeHead(406).end();
    return;
  }
  if (encoding !== "identity") res.setHeader("Content-Encoding", encoding);
  const body = versions[encoding];
  res.writeHead(!found || path === "/404.html" ? 404 : 200, {
    "Content-Type": type,
    "Content-Length": body.length,
    "Cache-Control": cache,
  });
  res.end(req.method === "HEAD" ? undefined : body);
});
server.listen(port, "0.0.0.0", () => console.log("Urbivis na porta", port));
for (const signal of ["SIGTERM", "SIGINT"]) process.once(signal, () => server.close());

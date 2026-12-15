// NIGHT SHIFT — AGV Warehouse Spot the Difference
// Entrypoint: serves the static game locally and sanity-checks its assets.
// Run: node main.ts [port]   (Node 22.18+ strips types natively)
// With no port argument it verifies every asset exists, prints how to play,
// and exits 0 — safe for automated checks that just run the entrypoint twice.

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = fileURLToPath(new URL(".", import.meta.url));

const assets: string[] = [
  "index.html",
  "css/style.css",
  "js/differences.js",
  "js/renderer.js",
  "js/scenes.js",
  "js/audio.js",
  "js/game-state.js",
];

const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".md": "text/markdown; charset=utf-8",
};

async function checkAssets(): Promise<void> {
  for (const rel of assets) {
    const info = await stat(join(root, rel));
    if (!info.isFile() || info.size === 0) {
      throw new Error(`missing or empty asset: ${rel}`);
    }
  }
  const html: string = await readFile(join(root, "index.html"), "utf8");
  if (!html.includes("NIGHT SHIFT")) {
    throw new Error("index.html does not look like the game page");
  }
}

async function main(): Promise<void> {
  await checkAssets();
  const portArg: string | undefined = process.argv[2];
  if (portArg === undefined) {
    console.log("NIGHT SHIFT — AGV Warehouse Spot the Difference");
    console.log(`assets ok (${assets.length} files). 3 sets x 10 differences.`);
    console.log("play: open index.html, or serve it with: node main.ts 8080");
    return;
  }
  const port: number = Number(portArg);
  const server = createServer(async (req, res) => {
    const urlPath: string = decodeURIComponent(
      new URL(req.url ?? "/", "http://localhost").pathname,
    );
    const rel: string = normalize(urlPath === "/" ? "index.html" : urlPath.slice(1));
    if (rel.startsWith("..")) {
      res.writeHead(403).end("forbidden");
      return;
    }
    try {
      const body: Buffer = await readFile(join(root, rel));
      res
        .writeHead(200, {
          "content-type": types[extname(rel)] ?? "application/octet-stream",
        })
        .end(body);
    } catch {
      res.writeHead(404).end("not found");
    }
  });
  server.listen(port, () => {
    console.log(`NIGHT SHIFT serving at http://localhost:${port}/`);
  });
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});

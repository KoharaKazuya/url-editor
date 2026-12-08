import { createHash } from "node:crypto";
import { mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";

await build();

// Keep the initial HTML rendered so the app is visible before JavaScript loads.
const temp = await mkdtemp(join(tmpdir(), "url-editor-ssr-"));
try {
  await build({
    mode: "production",
    publicDir: false,
    ssr: { noExternal: true },
    build: { ssr: "src/prerender.tsx", outDir: temp, emptyOutDir: true },
  });
  const { renderPage } = await import(pathToFileURL(join(temp, "prerender.mjs")).href);
  const entry = "build/index.html";
  const html = await readFile(entry, "utf8");
  if (!html.includes("<!-- prerender -->")) throw new Error("Prerender marker is missing");
  await writeFile(entry, html.replace("<!-- prerender -->", () => renderPage()));
} finally {
  await rm(temp, { recursive: true, force: true });
}

// Generate revisions from the final deployment files, including prerendered HTML.
const files = (await readdir("build", { recursive: true, withFileTypes: true }))
  .filter((entry) => entry.isFile())
  .map((entry) => join(entry.parentPath, entry.name))
  .sort();
const precache = await Promise.all(files.map(async (file) => ({
  url: "/" + relative("build", file).split(sep).join("/"),
  revision: createHash("sha256").update(await readFile(file)).digest("hex"),
})));

await build({
  configFile: false,
  publicDir: false,
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
    "self.__WB_MANIFEST": JSON.stringify(precache),
  },
  build: {
    outDir: "build",
    emptyOutDir: false,
    lib: { entry: "src/sw.js", name: "UrlEditorWorker", formats: ["iife"], fileName: () => "sw.js" },
    minify: true,
  },
});

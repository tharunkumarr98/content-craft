/**
 * Build-time prerendering — runs after `vite build` and the SSR build (see package.json "build").
 *
 * For every route (static pages + every article, tip and dashboard) this writes a static HTML file
 * that already contains the page content and its own <title>, description, canonical URL,
 * Open Graph / Twitter tags and JSON-LD. Search engines and link previews (LinkedIn, X, Slack,
 * WhatsApp) read these without running JavaScript. In the browser, React then takes over as before.
 *
 * Output:
 *   dist/index.html                  home page
 *   dist/<route>/index.html          e.g. dist/articles/powerbi-tmdl-view/index.html
 *   dist/<route>.html                same file, for hosts that map /path -> /path.html
 *   dist/spa.html, dist/404.html     the plain app shell, used for unknown URLs
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "fs";
import { dirname, join, resolve } from "path";
import { fileURLToPath, pathToFileURL } from "url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SSR_ENTRY = join(ROOT, "dist-ssr", "entry-server.js");

// The Supabase client reads localStorage when it is created; give Node a harmless in-memory one.
if (typeof globalThis.localStorage === "undefined") {
  const store = new Map();
  globalThis.localStorage = {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    clear: () => store.clear(),
    key: (i) => [...store.keys()][i] ?? null,
    get length() { return store.size; },
  };
}

const { render, getRoutes } = await import(pathToFileURL(SSR_ENTRY).href);

const template = readFileSync(join(DIST, "index.html"), "utf-8");
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
if (!SEO_BLOCK.test(template)) throw new Error("index.html is missing the <!--seo:start--> ... <!--seo:end--> markers");
if (!template.includes('<div id="root"></div>')) throw new Error('index.html is missing <div id="root"></div>');

// Plain shell for client-side routes that are not prerendered (e.g. 404s).
writeFileSync(join(DIST, "spa.html"), template);
writeFileSync(join(DIST, "404.html"), template);

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const decode = (s) => s.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** Add og:/twitter: title & description when a page only set <title> and meta description. */
function completeHead(head) {
  const title = decode(head.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const desc = decode(head.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/)?.[1] ?? "");
  const extra = [];
  const has = (attr) => new RegExp(`(name|property)="${attr}"`).test(head);
  if (title && !has("og:title")) extra.push(`<meta property="og:title" content="${escapeAttr(title)}">`);
  if (title && !has("twitter:title")) extra.push(`<meta name="twitter:title" content="${escapeAttr(title)}">`);
  if (desc && !has("og:description")) extra.push(`<meta property="og:description" content="${escapeAttr(desc)}">`);
  if (desc && !has("twitter:description")) extra.push(`<meta name="twitter:description" content="${escapeAttr(desc)}">`);
  return [head, ...extra].join("\n    ");
}

const routes = getRoutes();
let count = 0;
for (const route of routes) {
  const { html, head } = render(route);
  const page = template
    .replace(SEO_BLOCK, completeHead(head))
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

  if (route === "/") {
    writeFileSync(join(DIST, "index.html"), page);
  } else {
    const rel = route.replace(/^\//, "");
    const dir = join(DIST, rel);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), page);
    writeFileSync(join(DIST, `${rel}.html`), page);
  }
  count++;
}

rmSync(join(ROOT, "dist-ssr"), { recursive: true, force: true });
console.log(`Prerendered ${count} pages.`);

/**
 * Build-time prerender entry. Used by scripts/prerender.mjs (not shipped to browsers).
 * Renders a route to static HTML so search engines and link previews (LinkedIn, X, Slack)
 * see each page's real title, description, canonical URL and content without running JavaScript.
 */
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import type { HelmetServerState } from "react-helmet-async";
import { AppShell } from "./App";
import { getArticles, getTips, getDashboards } from "./lib/content";

export function render(url: string) {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const html = renderToString(
    <AppShell
      helmetContext={helmetContext}
      router={(routes) => <StaticRouter location={url}>{routes}</StaticRouter>}
    />
  );
  const h = helmetContext.helmet!;
  const head = [h.title, h.meta, h.link, h.script].map((part) => part.toString()).join("\n");
  return { html, head };
}

export function getRoutes(): string[] {
  return [
    "/",
    "/articles",
    "/tips",
    "/dashboards",
    "/about",
    "/achievements",
    "/journey",
    "/newsletter",
    ...getArticles().map((a) => `/articles/${a.slug}`),
    ...getTips().map((t) => `/tips/${t.slug}`),
    ...getDashboards().map((d) => `/dashboards/${d.slug}`),
  ];
}

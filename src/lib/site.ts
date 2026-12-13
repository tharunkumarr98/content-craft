// Canonical public URL of the site (no trailing slash).
// Override with VITE_SITE_URL in .env or the hosting provider's environment variables.
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://www.techietips.co.in").replace(/\/$/, "");

export const SITE_NAME = "TechieTips";

// Default social preview image (1200x630) used when a page has no image of its own.
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-default.png`;

/** Absolute URL for a site path, without a trailing slash (except the home page). */
export const absoluteUrl = (path: string) => {
  const clean = path === "/" ? "/" : path.replace(/\/+$/, "");
  return `${SITE_URL}${clean}`;
};

// Moving to a custom domain: set SITE_ORIGIN to it and BASE_PATH to "".
export const SITE_ORIGIN = "https://somosalcance.github.io";
export const BASE_PATH: string = "/alcance-web";

/** Path to a file in public/, including the base path. */
export function assetPath(path: `/${string}`): string {
  return `${BASE_PATH}${path}`;
}

/** Absolute URL for metadata, the sitemap and JSON-LD. */
export function absoluteUrl(path: `/${string}` = "/"): string {
  return `${SITE_ORIGIN}${assetPath(path)}`;
}

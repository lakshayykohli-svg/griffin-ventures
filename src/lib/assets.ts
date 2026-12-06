/**
 * Prefixes local `/public` paths with `NEXT_PUBLIC_BASE_PATH` when hosted
 * under a GitHub Pages project subpath (e.g., `/griffin-ventures`).
 */
export function withBasePath(path: string): string {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  if (!basePath || !path.startsWith("/")) {
    return path;
  }
  return `${basePath}${path}`;
}

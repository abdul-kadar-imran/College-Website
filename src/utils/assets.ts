/**
 * Get the correct asset path that works with both Vercel and GitHub Pages
 * @param path - The asset path starting with /
 * @returns The path with the correct base URL prepended
 */
export function getAssetPath(path: string): string {
  // Remove leading slash if present, then add base URL
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const baseUrl = import.meta.env.BASE_URL;
  // Ensure baseUrl ends with / and cleanPath doesn't start with /
  return `${baseUrl}${cleanPath}`;
}




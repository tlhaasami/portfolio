/** Adds the base path that GitHub Pages needs in front of a file from public/. Elsewhere it changes nothing. */
export function prefixAsset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

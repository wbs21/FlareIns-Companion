/**
 * Canonical file scope for full-vault sync. Mirrors
 * `notes-engine/.../VaultPathPolicy.kt`; change both together so Android and
 * Obsidian agree on what exists.
 *
 * Paths are vault-relative and always use `/` as the separator.
 */

const EXCLUDED_DIRECTORIES = new Set([
  // Keep the default config directory excluded even when Obsidian is configured
  // to use a custom one; a stale .obsidian folder is still configuration data.
  ".obsidian",
  ".trash",
  ".git",
  ".flareins",
  "node_modules",
  ".stfolder",
]);

const EXCLUDED_FILES = new Set([
  ".ds_store",
  "thumbs.db",
  "desktop.ini",
]);

const EXCLUDED_SUFFIXES = [".tmp", ".part", ".crdownload", ".swp"];

function isConfigDirPath(segments: string[], configDir: string): boolean {
  const configured = configDir.split("/").filter(Boolean).map((segment) => segment.toLowerCase());
  return configured.length > 0 &&
    configured.length <= segments.length &&
    configured.every((segment, index) => segments[index] === segment);
}

/** True when any segment is a technical directory or the leaf is a temp/OS file. */
export function isExcludedVaultPath(relativePath: string, configDir: string): boolean {
  const segments = relativePath.split("/").filter(Boolean).map((segment) => segment.toLowerCase());
  if (segments.length === 0) return true;
  if (isConfigDirPath(segments, configDir)) return true;
  const directories = segments.slice(0, -1);
  if (directories.some((segment) => EXCLUDED_DIRECTORIES.has(segment))) return true;
  const leaf = segments[segments.length - 1];
  if (EXCLUDED_DIRECTORIES.has(leaf) || EXCLUDED_FILES.has(leaf)) return true;
  return EXCLUDED_SUFFIXES.some((suffix) => leaf.endsWith(suffix)) || leaf.endsWith("~");
}

/** Relative vault path accepted by sync and file APIs. */
export function isSafeVaultPath(relativePath: string): boolean {
  if (relativePath.trim().length === 0) return false;
  if (relativePath.startsWith("/")) return false;
  if (relativePath.includes("\\")) return false;
  if (relativePath.includes("\u0000")) return false;
  return relativePath.split("/").every((segment) => segment.length > 0 && segment !== "." && segment !== "..");
}

/** A path both sides may list, read, write or delete. */
export function isSyncableVaultPath(relativePath: string, configDir: string): boolean {
  return isSafeVaultPath(relativePath) && !isExcludedVaultPath(relativePath, configDir);
}

/** Markdown notes are indexed by Obsidian and the phone's notes engine. */
export function isMarkdownVaultPath(relativePath: string): boolean {
  return relativePath.toLowerCase().endsWith(".md");
}

/** UTF-8 file formats. Notes, Org records and JSON transfer as text, never base64. */
export function isTextVaultPath(relativePath: string): boolean {
  const lower = relativePath.toLowerCase();
  return lower.endsWith(".md") || lower.endsWith(".org") || lower.endsWith(".json");
}

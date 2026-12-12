import fs from "node:fs";
import path from "node:path";

/**
 * Lists vault-relative paths of every regular file below `root`.
 *
 * Mirrors the traversal rules of the LAN sync engine: dot entries are skipped
 * (`.obsidian`, `.git`, editor temp files) and symbolic links are never
 * followed. Preview generation uses this instead of Obsidian's in-memory file
 * index so both layers see exactly the same set of files.
 */
export function listVaultFiles(root: string): string[] {
  const resolvedRoot = path.resolve(root);
  const out: string[] = [];
  const pending = [resolvedRoot];
  while (pending.length > 0) {
    const dir = pending.pop() as string;
    let entries: fs.Dirent[];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      // Best effort: an unreadable folder is treated as absent.
      continue;
    }
    for (const entry of entries) {
      if (entry.name.startsWith(".")) continue;
      if (entry.isSymbolicLink()) continue;
      const absolute = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        pending.push(absolute);
        continue;
      }
      if (!entry.isFile()) continue;
      out.push(path.relative(resolvedRoot, absolute).split(path.sep).join("/"));
    }
  }
  return out.sort((a, b) => a.localeCompare(b));
}

import { appendFileSync, renameSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";

const MAX_LOG_BYTES = 512 * 1024;

/** Rotating file logger used for pairing and LAN diagnostics. */
export class PluginLog {
  constructor(
    private readonly vaultRoot: () => string | undefined,
    private readonly configDir: () => string,
    private readonly pluginId: string,
  ) {}

  write(message: string): void {
    const line = `${new Date().toISOString()} ${message}`;
    try {
      const base = this.vaultRoot();
      if (!base) return;
      const logPath = join(base, this.configDir(), "plugins", this.pluginId, "flareins.log");
      try {
        if (statSync(logPath).size > MAX_LOG_BYTES) {
          const previous = `${logPath}.1`;
          try { rmSync(previous, { force: true }); } catch { /* Rotation is best-effort. */ }
          renameSync(logPath, previous);
        }
      } catch {
        // No log file yet, or rotation failed; append below either way.
      }
      appendFileSync(logPath, `${line}\n`);
    } catch {
      // Logging must never break pairing.
    }
  }
}

import type { App } from "obsidian";
import { ExcalidrawPreviewGenerator, isExcalidrawPath } from "./excalidrawPreview.js";
import { listVaultFiles } from "./vaultWalk.js";

/** Narrow generator surface so the queue can be driven by a test double. */
export interface PreviewGenerator {
  generate(filePath: string, content: string): Promise<string | null>;
  delete(filePath: string): Promise<void>;
}

/** Timer surface for debouncing, so the queue can run outside a DOM. */
export interface PreviewTimers {
  set(callback: () => void, delayMs: number): number;
  clear(handle: number): void;
}

const windowTimers: PreviewTimers = {
  set: (callback, delayMs) => window.setTimeout(callback, delayMs),
  clear: (handle) => window.clearTimeout(handle),
};

export interface PreviewControllerOptions {
  app: App;
  vaultRoot?: string;
  enabled: () => boolean;
  debounceMs?: number;
  /** Optional injection points; production uses the browser timers. */
  generator?: PreviewGenerator;
  timers?: PreviewTimers;
}

/**
 * Owns Excalidraw preview generation: debouncing, one-at-a-time queueing and
 * cleanup. Obsidian vault events are registered by the composition root.
 */
export class PreviewController {
  private readonly generator: PreviewGenerator | null;
  private readonly timers: PreviewTimers;
  private readonly pendingTimers = new Map<string, number>();
  private readonly revisions = new Map<string, number>();
  private queue: Promise<void> = Promise.resolve();
  private disposed = false;
  private readonly debounceMs: number;

  constructor(private readonly options: PreviewControllerOptions) {
    this.generator = options.generator ?? (options.vaultRoot
      ? new ExcalidrawPreviewGenerator(options.vaultRoot)
      : null);
    this.debounceMs = options.debounceMs ?? 500;
    this.timers = options.timers ?? windowTimers;
  }

  get available(): boolean {
    return this.generator !== null;
  }

  /**
   * Queues every existing Excalidraw note, preserving the original traversal
   * order. Paths come from the on-disk vault scan the sync engine uses, so the
   * two layers always agree on which files exist.
   */
  async refreshAll(): Promise<void> {
    const root = this.options.vaultRoot;
    if (this.disposed || !this.generator || !root || !this.options.enabled()) return;
    for (const filePath of listVaultFiles(root)) {
      if (isExcalidrawPath(filePath)) this.enqueue(filePath);
    }
  }

  schedule(filePath: string, immediate = false): void {
    if (this.disposed || !this.options.enabled() || !isExcalidrawPath(filePath)) return;
    this.bumpRevision(filePath);
    const existing = this.pendingTimers.get(filePath);
    if (existing !== undefined) this.timers.clear(existing);
    if (immediate) {
      this.pendingTimers.delete(filePath);
      this.enqueue(filePath);
      return;
    }
    this.pendingTimers.set(filePath, this.timers.set(() => {
      this.pendingTimers.delete(filePath);
      this.enqueue(filePath);
    }, this.debounceMs));
  }

  /** Removes pending work and any generated preview after all earlier writes. */
  delete(filePath: string): void {
    const existing = this.pendingTimers.get(filePath);
    if (existing !== undefined) {
      this.timers.clear(existing);
      this.pendingTimers.delete(filePath);
    }
    this.bumpRevision(filePath);
    const generator = this.generator;
    if (!generator) return;
    this.enqueueCleanup(() => generator.delete(filePath));
  }

  dispose(): void {
    this.disposed = true;
    for (const timer of this.pendingTimers.values()) this.timers.clear(timer);
    this.pendingTimers.clear();
  }

  private bumpRevision(filePath: string): number {
    const revision = (this.revisions.get(filePath) ?? 0) + 1;
    this.revisions.set(filePath, revision);
    return revision;
  }

  private isCurrent(filePath: string, revision: number): boolean {
    return !this.disposed &&
      this.options.enabled() &&
      (this.revisions.get(filePath) ?? 0) === revision;
  }

  private enqueue(filePath: string): void {
    const generator = this.generator;
    if (!generator || !this.options.enabled()) return;
    const revision = this.revisions.get(filePath) ?? 0;
    this.queue = this.queue
      .then(async () => {
        if (!this.isCurrent(filePath, revision)) return;
        const content = await this.options.app.vault.adapter.read(filePath);
        if (!this.isCurrent(filePath, revision)) return;
        await generator.generate(filePath, content);
      })
      .catch((error) => {
        console.warn(`FlareIns: failed to generate Excalidraw preview for ${filePath}`, error);
      });
  }

  private enqueueCleanup(cleanup: () => Promise<void>): void {
    this.queue = this.queue
      .then(cleanup)
      .catch((error) => {
        console.warn("FlareIns: failed to clean up Excalidraw preview", error);
      });
  }
}

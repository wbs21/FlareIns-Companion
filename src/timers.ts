type TimerId = ReturnType<typeof setTimeout>;

interface TimerHost {
  setTimeout(handler: () => void, timeout?: number): unknown;
  clearTimeout(id: unknown): void;
}

/**
 * Obsidian plugin code runs in an Electron renderer, where timers must be taken
 * from the owning window so popout windows keep working. Node-based tests have
 * no window, so they fall back to the globals.
 */
const host: TimerHost = typeof window === "undefined"
  ? (globalThis as unknown as TimerHost)
  : (window as unknown as TimerHost);

export function setTimer(handler: () => void, timeout: number): TimerId {
  return host.setTimeout(handler, timeout) as TimerId;
}

export function clearTimer(id: TimerId | null | undefined): void {
  if (id === null || id === undefined) return;
  host.clearTimeout(id);
}

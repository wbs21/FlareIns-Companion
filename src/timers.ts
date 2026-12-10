import {
  clearTimeout as clearNodeTimeout,
  setTimeout as setNodeTimeout,
} from "node:timers";

export interface TimerHandle {
  clear(): void;
  unref?(): void;
}

/**
 * Obsidian plugin code runs in an Electron renderer, where timers must be taken
 * from the owning window so popout windows keep working. Node-based tests have
 * no window, so they use Node's timer module as an explicit fallback.
 */
export function setTimer(handler: () => void, timeout: number): TimerHandle {
  if (typeof window === "undefined") {
    const id = setNodeTimeout(handler, timeout);
    return {
      clear: () => clearNodeTimeout(id),
      unref: () => id.unref(),
    };
  }

  const id = window.setTimeout(handler, timeout);
  return {
    clear: () => window.clearTimeout(id),
  };
}

export function clearTimer(timer: TimerHandle | null | undefined): void {
  timer?.clear();
}

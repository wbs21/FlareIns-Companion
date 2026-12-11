import type { ButtonComponent } from "obsidian";

/**
 * `setDestructive` was added after our minimum supported Obsidian version.
 * Keep the visual danger treatment without calling the deprecated
 * `setWarning` API on newer releases.
 */
export function markDestructive(button: ButtonComponent): ButtonComponent {
  const modern = button as ButtonComponent & { setDestructive?: () => ButtonComponent };
  if (typeof modern.setDestructive === "function") return modern.setDestructive();
  button.buttonEl.addClass("mod-warning");
  return button;
}

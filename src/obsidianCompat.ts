import { requireApiVersion, type ButtonComponent } from "obsidian";

type DestructiveButton = ButtonComponent & {
  setDestructive(): ButtonComponent;
};

/**
 * `setDestructive` was added after our minimum supported Obsidian version.
 * Keep the visual danger treatment on older releases, including the versions
 * that still expose the deprecated `setWarning` API.
 */
export function markDestructive(button: ButtonComponent): ButtonComponent {
  if (requireApiVersion("1.13.0")) {
    (button as DestructiveButton).setDestructive();
    return button;
  }

  button.buttonEl.addClass("mod-warning");
  return button;
}

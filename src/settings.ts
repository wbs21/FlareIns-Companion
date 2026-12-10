import { Notice, PluginSettingTab, Setting, requireApiVersion } from "obsidian";
import type { SettingDefinitionItem } from "obsidian";
import type FlareInsPlugin from "../main.js";

export interface PairedDevice {
  clientId: string;
  deviceName: string;
  host: string;
  approvedAt: number;
  /** Assigned at first approval; makes discovery and trust survive code expiry. */
  permanentKey?: string;
}

export interface FlareInsSettings {
  deviceName: string;
  syncCode: string;
  autoStart: boolean;
  syncRecoveryHistory: boolean;
  generateExcalidrawPreviews: boolean;
  debugLogging: boolean;
  pairedDevices: PairedDevice[];
  /** Epoch millis; 0 means the code never expires (legacy installs). */
  syncCodeIssuedAt: number;
  syncCodeExpiresAt: number;
  /** Last TCP port the LAN server listened on; reused for reconnects. */
  lanPort: number;
  blockedDevices: string[];
}

export const DEFAULT_SETTINGS: FlareInsSettings = {
  deviceName: "",
  syncCode: "",
  autoStart: true,
  syncRecoveryHistory: false,
  generateExcalidrawPreviews: true,
  debugLogging: false,
  pairedDevices: [],
  syncCodeIssuedAt: 0,
  syncCodeExpiresAt: 0,
  lanPort: 0,
  blockedDevices: [],
};

export function isSyncCodeExpired(settings: FlareInsSettings, now = Date.now()): boolean {
  return settings.syncCodeExpiresAt > 0 && now >= settings.syncCodeExpiresAt;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export class FlareInsSettingTab extends PluginSettingTab {
  private removeStatusListener: (() => void) | undefined;

  constructor(private readonly plugin: FlareInsPlugin) {
    super(plugin.app, plugin);
  }

  /**
   * Declarative settings support for Obsidian 1.13+. The same rendering helpers
   * are used by display() on older versions, so the plugin keeps its 1.5.0
   * minimum while remaining fully searchable on current releases.
   */
  getSettingDefinitions(): SettingDefinitionItem[] {
    const items: SettingDefinitionItem[] = [
      {
        name: "Pair a phone",
        desc: "Show a QR code. Scan it in FlareIns → Notes sync. The code expires in 5 minutes.",
        render: (setting) => this.renderPairing(setting),
      },
      {
        name: "Device name",
        desc: "Name shown on the phone during nearby device discovery.",
        render: (setting) => this.renderDeviceName(setting),
      },
      {
        name: "Auto-start on load",
        desc: "Start the LAN server when Obsidian opens, including after QR pairing.",
        render: (setting) => this.renderAutoStart(setting),
      },
      {
        name: "Sync recovery history",
        desc: "Share bounded page snapshots with the paired phone. Takes effect on the next connection.",
        render: (setting) => this.renderRecoveryHistory(setting),
      },
      {
        name: "Generate Excalidraw SVG previews",
        desc: "Store lightweight SVG previews under attachments/excalidraw-previews.",
        render: (setting) => this.renderExcalidrawPreviews(setting),
      },
      {
        name: "Debug logging",
        desc: "Write troubleshooting details to flareins.log in the plugin folder. Disabled by default.",
        render: (setting) => this.renderDebugLogging(setting),
      },
    ];

    if (this.plugin.settings.pairedDevices.length > 0) {
      items.push({
        name: "Paired devices",
        desc: `${this.plugin.settings.pairedDevices.length} confirmed device(s)`,
        searchable: false,
      });
      for (const device of this.plugin.settings.pairedDevices) {
        items.push({
          name: device.deviceName,
          desc: device.host,
          render: (setting) => this.renderPairedDevice(setting, device),
        });
      }
    }

    if (this.plugin.settings.blockedDevices.length > 0) {
      items.push({
        name: "Blocked devices",
        desc: "Removed devices must pair again with a new QR code.",
        searchable: false,
      });
      for (const id of [...this.plugin.settings.blockedDevices]) {
        items.push({
          name: id,
          render: (setting) => this.renderBlockedDevice(setting, id),
        });
      }
    }

    items.push({
      name: "Status",
      desc: this.plugin.lanStatus(),
      render: (setting) => this.renderStatus(setting),
    });

    return items;
  }

  /** Fallback used by Obsidian versions before declarative settings (1.13). */
  display(): void {
    this.renderLegacy();
  }

  private renderLegacy(): void {
    const { containerEl } = this;
    this.removeStatusListener?.();
    this.removeStatusListener = undefined;
    containerEl.empty();

    this.renderPairing(
      new Setting(containerEl)
        .setName("Pair a phone")
        .setDesc("Show a QR code. Scan it in FlareIns → Notes sync. The code expires in 5 minutes.")
    );
    this.renderDeviceName(
      new Setting(containerEl)
        .setName("Device name")
        .setDesc("Name shown on the phone during nearby device discovery.")
    );
    this.renderAutoStart(
      new Setting(containerEl)
        .setName("Auto-start on load")
        .setDesc("Start the LAN server when Obsidian opens, including after QR pairing.")
    );
    this.renderRecoveryHistory(
      new Setting(containerEl)
        .setName("Sync recovery history")
        .setDesc("Share bounded page snapshots with the paired phone. Takes effect on the next connection.")
    );
    this.renderExcalidrawPreviews(
      new Setting(containerEl)
        .setName("Generate Excalidraw SVG previews")
        .setDesc("Store lightweight SVG previews under attachments/excalidraw-previews.")
    );
    this.renderDebugLogging(
      new Setting(containerEl)
        .setName("Debug logging")
        .setDesc("Write troubleshooting details to flareins.log in the plugin folder. Disabled by default.")
    );

    if (this.plugin.settings.pairedDevices.length > 0) {
      new Setting(containerEl)
        .setName("Paired devices")
        .setDesc(`${this.plugin.settings.pairedDevices.length} confirmed device(s)`);
      for (const device of this.plugin.settings.pairedDevices) {
        this.renderPairedDevice(
          new Setting(containerEl)
            .setName(device.deviceName)
            .setDesc(device.host),
          device,
        );
      }
    }

    if (this.plugin.settings.blockedDevices.length > 0) {
      new Setting(containerEl)
        .setName("Blocked devices")
        .setDesc("Removed devices must pair again with a new QR code.");
      for (const id of [...this.plugin.settings.blockedDevices]) {
        this.renderBlockedDevice(new Setting(containerEl).setName(id), id);
      }
    }

    this.renderStatus(new Setting(containerEl).setName("Status").setDesc(this.plugin.lanStatus()));
  }

  private refreshSettings(): void {
    if (requireApiVersion("1.13.0")) this.update();
    else this.renderLegacy();
  }

  private renderPairing(setting: Setting): void {
    setting.addButton((button) =>
      button
        .setButtonText("Show pairing QR")
        .setCta()
        .onClick(() => void this.plugin.openPairingQr())
    );
  }

  private renderDeviceName(setting: Setting): void {
    setting.addText((text) =>
      text
        .setPlaceholder("computer hostname")
        .setValue(this.plugin.settings.deviceName)
        .onChange((value) => {
          this.plugin.settings.deviceName = value;
          this.plugin.scheduleSettingsSave(true);
        })
    );
  }

  private renderAutoStart(setting: Setting): void {
    setting.addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.autoStart).onChange(async (value) => {
        this.plugin.settings.autoStart = value;
        await this.plugin.saveSettings();
      })
    );
  }

  private renderRecoveryHistory(setting: Setting): void {
    setting.addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.syncRecoveryHistory).onChange(async (value) => {
        this.plugin.settings.syncRecoveryHistory = value;
        await this.plugin.saveSettings(true);
      })
    );
  }

  private renderExcalidrawPreviews(setting: Setting): void {
    setting.addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.generateExcalidrawPreviews).onChange(async (value) => {
        this.plugin.settings.generateExcalidrawPreviews = value;
        await this.plugin.saveSettings();
        if (value) void this.plugin.refreshExcalidrawPreviews();
      })
    );
  }

  private renderDebugLogging(setting: Setting): void {
    setting.addToggle((toggle) =>
      toggle.setValue(this.plugin.settings.debugLogging).onChange(async (value) => {
        this.plugin.settings.debugLogging = value;
        await this.plugin.saveSettings();
      })
    );
  }

  private renderPairedDevice(setting: Setting, device: PairedDevice): void {
    setting.addButton((button) => {
      this.styleDestructive(button);
      return button
        .setButtonText("Remove")
        .onClick(async () => {
          const previousDevices = this.plugin.settings.pairedDevices;
          const previousBlocked = this.plugin.settings.blockedDevices;
          this.plugin.settings.pairedDevices = this.plugin.settings.pairedDevices
            .filter((item) => item.clientId !== device.clientId);
          this.plugin.settings.blockedDevices = [...previousBlocked, device.clientId];
          try {
            await this.plugin.saveSettings();
            this.plugin.scheduleSettingsSave(true);
            this.refreshSettings();
          } catch (error) {
            this.plugin.settings.pairedDevices = previousDevices;
            this.plugin.settings.blockedDevices = previousBlocked;
            new Notice(`FlareIns: failed to save paired devices: ${errorMessage(error)}`);
          }
        });
    });
  }

  private renderBlockedDevice(setting: Setting, id: string): void {
    setting.addButton((button) =>
      button.setButtonText("Unblock").onClick(async () => {
        this.plugin.settings.blockedDevices = this.plugin.settings.blockedDevices
          .filter((item) => item !== id);
        await this.plugin.saveSettings();
        this.plugin.scheduleSettingsSave(true);
        this.refreshSettings();
      })
    );
  }

  private styleDestructive(button: { setDestructive?: () => unknown; setClass(cls: string): unknown }): void {
    if (typeof button.setDestructive === "function") button.setDestructive();
    else button.setClass("mod-warning");
  }

  private renderStatus(setting: Setting): () => void {
    this.removeStatusListener?.();
    setting.setDesc(this.plugin.lanStatus());
    const remove = this.plugin.onStatusChange((value) => {
      setting.setDesc(value);
    });
    this.removeStatusListener = remove;
    return () => {
      remove();
      if (this.removeStatusListener === remove) this.removeStatusListener = undefined;
    };
  }

  hide(): void {
    this.removeStatusListener?.();
    this.removeStatusListener = undefined;
    super.hide();
  }
}

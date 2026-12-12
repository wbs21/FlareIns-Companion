import { Notice, PluginSettingTab, Setting } from "obsidian";
import type { App, Plugin, SettingDefinitionItem } from "obsidian";
import { t } from "./i18n.js";
import type { FlareInsSettings } from "./settingsSchema.js";
import { markDestructive } from "./obsidianCompat.js";

export {
  DEFAULT_SETTINGS,
  isSyncCodeExpired,
  type FlareInsSettings,
  type PairedDevice,
} from "./settingsSchema.js";

/** Narrow contract between the settings UI and the plugin composition root. */
export interface FlareInsSettingsHost {
  readonly app: App;
  getSettings(): FlareInsSettings;
  openPairingQr(): Promise<void>;
  scheduleSettingsSave(restartLan?: boolean): void;
  saveSettings(restartLan?: boolean): Promise<void>;
  refreshExcalidrawPreviews(): Promise<void>;
  lanStatus(): string;
  onStatusChange(listener: (status: string) => void): () => void;
}

export class FlareInsSettingTab extends PluginSettingTab {
  private removeStatusListener: (() => void) | undefined;

  constructor(plugin: Plugin, private readonly host: FlareInsSettingsHost) {
    super(host.app, plugin);
  }

  // Obsidian 1.13+ renders getSettingDefinitions; this override is only the
  // legacy entry point kept for the plugin's 1.7.2 minimum version.
  display(): void {
    this.render();
  }

  private render(): void {
    this.removeStatusListener?.();
    this.removeStatusListener = undefined;
    this.containerEl.empty();

    this.pairPhoneRow(new Setting(this.containerEl));
    this.deviceNameRow(new Setting(this.containerEl));
    this.autoStartRow(new Setting(this.containerEl));
    this.historyRow(new Setting(this.containerEl));
    this.excalidrawRow(new Setting(this.containerEl));

    const settings = this.host.getSettings();
    if (settings.pairedDevices.length > 0) {
      new Setting(this.containerEl)
        .setName(t("settings.pairedDevices"))
        .setDesc(t("settings.pairedCount", { count: settings.pairedDevices.length }));
      for (const device of settings.pairedDevices) {
        this.pairedDeviceRow(new Setting(this.containerEl), device.clientId);
      }
    }

    if (settings.blockedDevices.length > 0) {
      new Setting(this.containerEl)
        .setName(t("settings.blockedDevices"))
        .setDesc(t("settings.blockedDesc"));
      for (const id of settings.blockedDevices) {
        this.blockedDeviceRow(new Setting(this.containerEl), id);
      }
    }

    this.statusRow(new Setting(this.containerEl));
  }

  getSettingDefinitions(): SettingDefinitionItem[] {
    const settings = this.host.getSettings();
    const definitions: SettingDefinitionItem[] = [
      {
        name: t("settings.pairPhone"),
        desc: t("settings.pairDesc"),
        render: (setting) => { this.pairPhoneRow(setting); },
      },
      {
        name: t("settings.deviceName"),
        desc: t("settings.deviceNameDesc"),
        render: (setting) => { this.deviceNameRow(setting); },
      },
      {
        name: t("settings.autoStart"),
        desc: t("settings.autoStartDesc"),
        render: (setting) => { this.autoStartRow(setting); },
      },
      {
        name: t("settings.history"),
        desc: t("settings.historyDesc"),
        render: (setting) => { this.historyRow(setting); },
      },
      {
        name: t("settings.excalidraw"),
        desc: t("settings.excalidrawDesc"),
        render: (setting) => { this.excalidrawRow(setting); },
      },
    ];

    if (settings.pairedDevices.length > 0) {
      definitions.push({
        name: t("settings.pairedDevices"),
        desc: t("settings.pairedCount", { count: settings.pairedDevices.length }),
      });
      for (const device of settings.pairedDevices) {
        definitions.push({
          name: device.deviceName,
          desc: device.host,
          render: (setting) => { this.pairedDeviceRow(setting, device.clientId); },
        });
      }
    }

    if (settings.blockedDevices.length > 0) {
      definitions.push({ name: t("settings.blockedDevices"), desc: t("settings.blockedDesc") });
      for (const id of settings.blockedDevices) {
        definitions.push({
          name: id,
          render: (setting) => { this.blockedDeviceRow(setting, id); },
        });
      }
    }

    definitions.push({
      name: t("settings.status"),
      desc: this.host.lanStatus(),
      render: (setting) => { this.statusRow(setting); },
    });
    return definitions;
  }

  hide(): void {
    this.removeStatusListener?.();
    this.removeStatusListener = undefined;
    super.hide();
  }

  private pairPhoneRow(setting: Setting): void {
    setting
      .setName(t("settings.pairPhone"))
      .setDesc(t("settings.pairDesc"))
      .addButton((button) =>
        button
          .setButtonText(t("settings.showQr"))
          .setCta()
          .onClick(() => void this.host.openPairingQr())
      );
  }

  private deviceNameRow(setting: Setting): void {
    const settings = this.host.getSettings();
    setting
      .setName(t("settings.deviceName"))
      .setDesc(t("settings.deviceNameDesc"))
      .addText((text) =>
        text
          .setPlaceholder(t("settings.hostname"))
          .setValue(settings.deviceName)
          .onChange((value) => {
            settings.deviceName = value;
            this.host.scheduleSettingsSave(true);
          })
      );
  }

  private autoStartRow(setting: Setting): void {
    const settings = this.host.getSettings();
    setting
      .setName(t("settings.autoStart"))
      .setDesc(t("settings.autoStartDesc"))
      .addToggle((toggle) =>
        toggle.setValue(settings.autoStart).onChange((value) => {
          settings.autoStart = value;
          void this.host.saveSettings();
        })
      );
  }

  private historyRow(setting: Setting): void {
    const settings = this.host.getSettings();
    setting
      .setName(t("settings.history"))
      .setDesc(t("settings.historyDesc"))
      .addToggle((toggle) =>
        toggle.setValue(settings.syncRecoveryHistory).onChange((value) => {
          settings.syncRecoveryHistory = value;
          void this.host.saveSettings(true);
        })
      );
  }

  private excalidrawRow(setting: Setting): void {
    const settings = this.host.getSettings();
    setting
      .setName(t("settings.excalidraw"))
      .setDesc(t("settings.excalidrawDesc"))
      .addToggle((toggle) =>
        toggle.setValue(settings.generateExcalidrawPreviews).onChange((value) => {
          settings.generateExcalidrawPreviews = value;
          void this.host.saveSettings().then(() => {
            if (value) void this.host.refreshExcalidrawPreviews();
          });
        })
      );
  }

  private pairedDeviceRow(setting: Setting, clientId: string): void {
    const settings = this.host.getSettings();
    const device = settings.pairedDevices.find((item) => item.clientId === clientId);
    if (!device) return;
    setting
      .setName(device.deviceName)
      .setDesc(device.host)
      .addButton((button) =>
        markDestructive(button.setButtonText(t("settings.remove")))
          .onClick(async () => {
            const previousDevices = settings.pairedDevices.map((item) => ({ ...item }));
            const previousBlocked = [...settings.blockedDevices];
            settings.pairedDevices = settings.pairedDevices
              .filter((item) => item.clientId !== clientId);
            settings.blockedDevices = [...previousBlocked, clientId];
            try {
              await this.host.saveSettings(true);
              this.refresh();
            } catch (error) {
              settings.pairedDevices = previousDevices;
              settings.blockedDevices = previousBlocked;
              new Notice(`FlareIns: failed to save paired devices: ${String((error as Error).message ?? error)}`);
            }
          })
      );
  }

  private blockedDeviceRow(setting: Setting, id: string): void {
    const settings = this.host.getSettings();
    setting
      .setName(id)
      .addButton((button) =>
        button.setButtonText(t("settings.unblock")).onClick(async () => {
          const previousBlocked = [...settings.blockedDevices];
          settings.blockedDevices = settings.blockedDevices.filter((item) => item !== id);
          try {
            await this.host.saveSettings(true);
            this.refresh();
          } catch (error) {
            settings.blockedDevices = previousBlocked;
            new Notice(`FlareIns: failed to save blocked devices: ${String((error as Error).message ?? error)}`);
          }
        })
      );
  }

  private statusRow(setting: Setting): void {
    setting.setName(t("settings.status")).setDesc(this.host.lanStatus());
    this.removeStatusListener?.();
    this.removeStatusListener = this.host.onStatusChange((value) => {
      setting.setDesc(value);
    });
  }

  private refresh(): void {
    const updatable = this as unknown as { update?: () => void };
    if (typeof updatable.update === "function") {
      updatable.update.call(this);
      return;
    }
    // Older Obsidian versions have no update(); rebuild the same rows directly
    // instead of going through the deprecated entry point.
    this.render();
  }
}

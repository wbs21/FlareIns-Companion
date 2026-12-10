# FlareIns Companion

FlareIns Companion syncs notes and attachments between Obsidian on your desktop and the FlareIns mobile app over an encrypted connection on your local network. It does not use a cloud service or require an account.

This repository contains the complete plugin source and the built `main.js` required by Obsidian.

## Features

- Encrypted, bidirectional sync for Markdown files and `attachments/`
- QR-only pairing with a five-minute temporary code
- Bonjour/mDNS and local UDP discovery on the same LAN
- Remembered LAN port with automatic fallback to a free port
- Per-address authentication rate limiting and explicit trusted-device approval
- HKDF-SHA256 session keys and AES-256-GCM framed messages
- Prefix and hash checks, resumable transfers, and visible conflict copies
- Deletion backups under `.flareins/sync-trash/`
- Optional bounded recovery history and Excalidraw SVG previews
- Desktop-only plugin using Obsidian's Node.js APIs (`isDesktopOnly: true`)

## Requirements

- Obsidian desktop 1.5.0 or later
- The FlareIns mobile app
- Both devices connected to the same local network
- A firewall rule that permits the observed TCP port and local discovery traffic when prompted by the operating system

## Installation

### From Community plugins

After FlareIns Companion has been accepted into the Obsidian Community directory:

1. Open **Settings → Community plugins → Browse**.
2. Search for **FlareIns Companion**.
3. Install and enable the plugin.

### Manual installation

1. Close Obsidian.
2. Create `<your-vault>/<config-folder>/plugins/flareins-companion/`. The configuration folder is `.obsidian` unless you changed Obsidian's configuration folder setting.
3. Copy `main.js` and `manifest.json` into that folder. If you are using the packaged ZIP, you may also copy `versions.json`.
4. Reopen Obsidian and enable **FlareIns Companion** under **Community plugins**.

The plugin folder name must be `flareins-companion` because it matches the plugin ID.

## Pairing

1. Open **Settings → FlareIns Companion → Show pairing QR**.
2. In FlareIns on the phone, open **Notes → Notes sync → Scan QR**.
3. Confirm the new device in Obsidian when prompted.

After pairing, the phone stores a per-device permanent key and can reconnect when both devices are on the same LAN. The temporary QR code expires after five minutes.

## Network and vault access

FlareIns Companion is local-first. It does not contact an internet service, does not use a cloud relay, and does not include telemetry or advertising.

To sync on the LAN, starting the companion:

- Opens a TCP listener on `0.0.0.0` using the last remembered port or an operating-system-assigned free port.
- Advertises `_flareins._tcp` through mDNS on UDP port 5353.
- Listens for FlareIns discovery messages on UDP port 53319 and the local multicast group `224.0.0.167`.
- Places only a private IPv4 address, port, device name, and short-lived pairing code in the QR payload.

The plugin reads and writes files **only inside the selected Obsidian vault**, including:

- Markdown notes and `attachments/`
- `.flareins/` metadata, vector-clock state, recovery snapshots, and deletion backups
- `attachments/excalidraw-previews/` when preview generation is enabled
- `<vault.configDir>/plugins/flareins-companion/flareins.log` only when **Debug logging** is enabled

Debug logging is disabled by default. When enabled, the local log may include device names, device IDs, and LAN addresses to help troubleshoot a connection; it is never uploaded by the plugin.

### Why these permissions are needed

- Native filesystem APIs are used for encrypted binary transfers, atomic file replacement, resumable writes, and recovery snapshots. Every synchronization path is resolved against the configured vault root and validated to reject path traversal and symbolic links; the plugin does not browse the rest of the computer.
- The vault is enumerated only to build the encrypted file index that the paired phone receives. The index is not sent anywhere else.
- The clipboard is written only when you choose **Copy pairing link** in the pairing dialog.

## Security

- The temporary QR code is valid for five minutes and is not the long-term credential.
- Paired devices receive a per-device key. Unknown devices require confirmation inside Obsidian.
- Five failed authentication attempts from one address within five minutes block that address for 60 seconds.
- Session keys use HKDF-SHA256; messages use AES-256-GCM with a four-byte length prefix.
- Replay protection binds each frame to its nonce, direction, and sequence number.
- A single transferred file is limited to 64 MB. Vault scans and transfer reads use asynchronous filesystem I/O.
- Conflicts produce visible conflict copies instead of silently overwriting notes.
- Search is intentionally not included; search-related messages are rejected.

## Build from source

Requirements: Node.js 20 or later and npm.

```bash
npm ci
npm run build
```

`npm run build` type-checks the TypeScript source and writes the Obsidian bundle to `main.js`.

Other useful commands:

```bash
npm test          # build and run the end-to-end checks
npm run package   # build and create dist/flareins-companion-<version>.zip
npm run release:check
```

The packaged ZIP contains files for manual installation and is written under `dist/`, which is not committed.

## Release for Obsidian

1. Update the version in `package.json`.
2. Run `npm version <x.y.z> --no-git-tag-version` so `manifest.json` and `versions.json` stay in sync.
3. Run `npm ci`, `npm test`, and `npm run release:check`.
4. Commit the source and the rebuilt root `main.js`.
5. Create and push a Git tag whose name **exactly** matches the manifest version, without a `v` prefix. For example:

   ```bash
   git tag -a 0.8.6 -m "0.8.6"
   git push origin 0.8.6
   ```

The workflow in `.github/workflows/release.yml` builds the plugin and creates a draft GitHub release with these required binary attachments:

- `main.js`
- `manifest.json`

Publish the draft after reviewing it. Obsidian downloads the release whose tag matches `manifest.json`. Do not upload only the automatically generated source archive.

## Submitting to the Community directory

1. Push the repository to a public GitHub repository.
2. Publish the GitHub release described above.
3. Sign in at <https://community.obsidian.md> with an Obsidian account.
4. Connect the GitHub account that owns the repository.
5. Select **Plugins → New plugin**, enter the repository URL, and submit it for review.
6. Address any automated review findings by publishing a new version.

The plugin ID `flareins-companion` must remain unchanged after publication.

## License

FlareIns Companion is released under the MIT License. See [LICENSE](LICENSE).

Bundled third-party components are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

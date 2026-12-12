# FlareIns Companion

FlareIns Companion is the desktop side of FlareIns for Obsidian. It contains the
encrypted full-vault LAN sync service and native Tasks, Check-ins and Accounting
views. Search stays on the phone; the plugin intentionally rejects search messages.

This repository is the standalone source for the Obsidian plugin and also commits
the built `main.js` so users can install it without a build step.

## Features

- Bonjour/mDNS and LocalSend-style UDP device discovery
- QR-only pairing: the desktop shows a 5-minute code, the phone scans it
- A remembered LAN port, with an OS-assigned free port as fallback
- Per-address authentication rate limiting and trusted-device confirmation
- HKDF-SHA256 session keys and AES-256-GCM framed messages
- Full-vault file sync, not just Markdown
- Task, check-in and accounting record merges with stable ids
- Shared record tombstones, first-sync confirmation and deterministic conflict handling
- Native Tasks, Check-ins and Accounting views in the Obsidian sidebar
- Heartbeat keepalive and file-level resume after disconnects
- Text transfer for Markdown, Org and JSON; binary attachments when enabled
- Hidden conflict copies under `.flareins/conflicts/`
- Deletion backups under the hidden `.flareins/sync-trash/` directory
- Local-only operation with no account or cloud service

## Requirements

- Obsidian desktop 1.7.2 or later
- The FlareIns mobile app
- Both devices connected to the same local network
- A firewall rule that permits the observed TCP port and local discovery traffic
  when prompted by the operating system

## Installation

### From Community plugins

After FlareIns Companion has been accepted into the Obsidian Community directory:

1. Open **Settings → Community plugins → Browse**.
2. Search for **FlareIns Companion**.
3. Install and enable the plugin.

### Manual installation

1. Close Obsidian.
2. Create `<your-vault>/<config-folder>/plugins/flareins-companion/`. The
   configuration folder is `.obsidian` unless you changed Obsidian's
   configuration folder setting.
3. Copy `main.js`, `manifest.json`, `versions.json` and `styles.css` from this
   repository (or from `flareins-companion-<version>.zip`) into that directory.
4. Start Obsidian, open **Settings → Community plugins**, and enable
   **FlareIns Companion**.

## QR pairing

1. Open **Settings → FlareIns Companion → Show pairing QR**.
2. The plugin picks a private LAN address, starts the server if needed, and
   generates a short-lived pairing code.
3. In FlareIns on the phone: **Notes → Notes sync → Scan QR**.
4. After a successful pairing the temporary code is cleared. The phone keeps a
   per-device permanent key and reconnects automatically on the same LAN.

The QR contains `flareins://pair?v=1&host=…&port=…&name=…&code=…`. The code is
valid for five minutes and is never the long-term credential. The plugin id is
`flareins-companion`; installations from the earlier `flareins-vault` identity
are not migrated.

## Protocol

| Item | Value |
| --- | --- |
| Service type | `_flareins._tcp` |
| Key derivation | HKDF-SHA256(temporary QR code or permanent key, salt=`flareins-lan-v1`, info=`session-key`, 32B) |
| Encryption | AES-256-GCM frames with a 4-byte big-endian length prefix |
| Messaging | hello / helloResponse / pairRequest / pairResult / ping / pong / requestFileList / fileList / fileRequest / fileContent / fileUpload / fileDelete / error |
| Replay protection | `replay-v1`: per-connection nonces plus direction/sequence-bound AAD |
| Large vaults | `paged-list-v1`: `requestFileListPaged` pages with a short-lived snapshot cursor |
| Attachments | non-text files are included when the client advertises `attachments-v1` |
| QR payload | `flareins://pair?v=1&host=<private IPv4>&port=<port>&name=<device>&code=<temporary code>` |

The wire protocol is shared with the Android app. Treat
`contract/lan-protocol-vectors.json` and `contract/record-merge-vectors.json` as
cross-language contracts: any change must be coordinated with the Android side
and verified by the contract tests.

## Build

```bash
npm ci
npm run build
```

`npm run build` regenerates `main.js`, refreshes `dist/`, and writes a
platform-neutral bundle named `flareins-companion-<version>.zip` in this
directory. macOS and Windows use the same files.

## End-to-end checks

```bash
npm test
npm run release:check
```

`npm test` covers the settings and VC stores, history and Excalidraw preview
handling, mDNS/discovery, key ids, record merges, view data parsing, Flare
services, pairing codes, the cross-language record-merge contract, and binary
sync.

For a phone test on the same Wi-Fi network, start a standalone desktop peer:

```bash
npm run device:server
```

Use connection code `devicelan4826` on the phone. The harness prints its
temporary vault path and accepts the first phone without an Obsidian modal.
For a real device test, run `adb reverse tcp:18190 tcp:18190` and point the
phone at `127.0.0.1:18190` when using a USB-connected test device.

## Current scope

- Search is intentionally not part of this plugin; all `query` messages are rejected.
- The plugin exposes no search API, index process or native search binary.
- Unknown devices require explicit approval in Obsidian and are persisted in the trusted-device list.
- Five failed authentication attempts within five minutes block the source address for 60 seconds.
- mDNS/UDP discovery failures are reported in server status; reconnecting discovers the newly assigned port automatically.
- Discovery advertises only the live short-lived code tag; permanent keys are never broadcast.
- Large vault manifests are paged with a 60-second server snapshot cursor.
- Replay protection uses per-connection nonces plus direction/sequence-bound AAD.
- Recovery history is limited to 20 snapshots per path, 256 paths and 256 MiB in total, retained for seven days.
- Excalidraw preview generation bounds compressed input, output size, element count and total points; LZString output is capped while decompressing.
- `isDesktopOnly: true`

## Permissions and privacy

FlareIns Companion is a desktop-only plugin and asks for exactly the abilities a
full-vault sync service needs:

- **Vault files:** sync hashes and transfers every file in the vault, so the
  plugin scans the vault directory itself rather than relying on Obsidian's
  in-memory index. The default and configured Obsidian configuration folders
  are skipped, and symbolic links are never followed.
- **Direct filesystem access:** large attachments and backup copies are moved
  with atomic replace operations, and every write is checked for symlinks and
  path escapes. Obsidian's vault adapter cannot express those guarantees, so the
  plugin uses the Node filesystem APIs of the desktop runtime.
- **Local network only:** the plugin listens on a LAN port, uses mDNS/UDP
  discovery and never contacts a remote server. There is no account, telemetry,
  analytics or crash reporting.
- **No clipboard or vault-wide text search:** the plugin never reads or writes
  the system clipboard, and search messages from the phone are rejected.

## Versioning

Keep `manifest.json`, `package.json`, `package-lock.json` and `versions.json` in
sync on every plugin release. Run `npm run release:check` before tagging or
uploading a release.

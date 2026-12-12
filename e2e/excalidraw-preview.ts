import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { clearTimeout as cancelTimeout, setTimeout as scheduleTimeout } from "node:timers";
import LZString from "lz-string";
import type { App } from "obsidian";
import { ExcalidrawPreviewGenerator, previewPathFor } from "../src/excalidrawPreview.js";
import { decompressFromBase64Bounded } from "../src/boundedLz.js";
import {
  type PreviewGenerator,
  type PreviewTimers,
  PreviewController,
} from "../src/previewController.js";

/** Node timers behind the controller's injectable timer surface. */
function nodeTimers(): PreviewTimers {
  const handles = new Map<number, ReturnType<typeof setTimeout>>();
  let nextHandle = 1;
  return {
    set: (callback, delayMs) => {
      const handle = nextHandle++;
      handles.set(handle, scheduleTimeout(callback, delayMs));
      return handle;
    },
    clear: (handle) => {
      const timer = handles.get(handle);
      if (timer !== undefined) {
        cancelTimeout(timer);
        handles.delete(handle);
      }
    },
  };
}

const vault = fs.mkdtempSync(path.join(os.tmpdir(), "flareins-excalidraw-"));
const sourcePath = "Excalidraw/preview-test.excalidraw.md";
const scene = {
  type: "excalidraw",
  version: 2,
  elements: [
    {
      type: "rectangle",
      x: 20,
      y: 30,
      width: 240,
      height: 120,
      strokeColor: "#1e1e1e",
      backgroundColor: "#fff3bf",
      strokeWidth: 2,
      opacity: 100,
    },
    {
      type: "arrow",
      x: 280,
      y: 90,
      width: 120,
      height: 20,
      points: [[0, 0], [120, 20]],
      strokeColor: "#1e1e1e",
      strokeWidth: 2,
      opacity: 100,
    },
    {
      type: "text",
      x: 50,
      y: 70,
      width: 160,
      height: 28,
      text: "Preview",
      fontSize: 20,
      textAlign: "left",
      strokeColor: "#1e1e1e",
      opacity: 100,
    },
    {
      type: "rectangle",
      x: 420,
      y: 30,
      width: 40,
      height: 120,
      angle: Math.PI / 2,
      strokeColor: "#c92a2a",
      backgroundColor: "transparent",
      strokeWidth: 2,
      opacity: 100,
    },
  ],
  appState: { viewBackgroundColor: "#ffffff" },
  files: {},
};
const compressed = LZString.compressToBase64(JSON.stringify(scene));
assert.equal(
  decompressFromBase64Bounded(compressed, 10_000),
  LZString.decompressFromBase64(compressed),
);
const bomb = LZString.compressToBase64("A".repeat(4096));
assert.throws(
  () => decompressFromBase64Bounded(bomb, 1024),
  /exceeds limit/,
);
const markdown = `---\nexcalidraw-plugin: parsed\n---\n## Drawing\n\`\`\`compressed-json\n${compressed}\n\`\`\`\n`;

const generator = new ExcalidrawPreviewGenerator(vault);
const preview = await generator.generate(sourcePath, markdown);
assert.equal(preview, previewPathFor(sourcePath));
const svg = fs.readFileSync(path.join(vault, preview), "utf8");
assert.match(svg, /<svg/);
assert.match(svg, /<rect/);
assert.match(svg, />Preview</);
assert.match(svg, /<polyline/);
assert.match(svg, /rotate\(90 /);
assert.match(svg, /fill="context-stroke"/);

await generator.delete(sourcePath);
assert.equal(fs.existsSync(path.join(vault, preview)), false);
fs.rmSync(vault, { recursive: true, force: true });

// Delete must win over an in-flight read: the stale generation task is skipped
// by revision, and cleanup still runs after that task settles.
const raceVault = fs.mkdtempSync(path.join(os.tmpdir(), "flareins-preview-race-"));
const raceSource = "Excalidraw/race.excalidraw.md";
const racePreview = previewPathFor(raceSource);
const racePreviewAbsolute = path.join(raceVault, racePreview);
fs.mkdirSync(path.dirname(racePreviewAbsolute), { recursive: true });
fs.writeFileSync(racePreviewAbsolute, "<svg/>", "utf8");

let readStartedResolve!: () => void;
const readStarted = new Promise<void>((resolve) => { readStartedResolve = resolve; });
let releaseRead!: (content: string) => void;
const readResult = new Promise<string>((resolve) => { releaseRead = resolve; });

let generateCalls = 0;
let deleteCalls = 0;
let cleanupDone!: () => void;
const cleanup = new Promise<void>((resolve) => { cleanupDone = resolve; });
const realGenerator = new ExcalidrawPreviewGenerator(raceVault);
const spyGenerator: PreviewGenerator = {
  generate: async (filePath, content) => {
    generateCalls++;
    return realGenerator.generate(filePath, content);
  },
  delete: async (filePath) => {
    deleteCalls++;
    await realGenerator.delete(filePath);
    cleanupDone();
  },
};

const controller = new PreviewController({
  app: {
    vault: {
      adapter: {
        read: (filePath: string) => {
          assert.equal(filePath, raceSource);
          readStartedResolve();
          return readResult;
        },
      },
    },
  } as unknown as App,
  enabled: () => true,
  generator: spyGenerator,
  timers: nodeTimers(),
});

controller.schedule(raceSource, true);
await readStarted;
controller.delete(raceSource);
releaseRead(markdown);
await cleanup;
await new Promise((resolve) => scheduleTimeout(resolve, 20));

assert.equal(generateCalls, 0, "a deleted file must not be regenerated");
assert.equal(deleteCalls, 1, "cleanup must run exactly once after the read settles");
assert.equal(fs.existsSync(racePreviewAbsolute), false, "stale preview must be removed");
controller.dispose();
fs.rmSync(raceVault, { recursive: true, force: true });

// refreshAll scans the vault on disk and must only pick up Excalidraw notes.
const scanVault = fs.mkdtempSync(path.join(os.tmpdir(), "flareins-preview-scan-"));
fs.mkdirSync(path.join(scanVault, "Drawings"), { recursive: true });
fs.mkdirSync(path.join(scanVault, "notes"), { recursive: true });
fs.mkdirSync(path.join(scanVault, ".trash"), { recursive: true });
fs.writeFileSync(path.join(scanVault, "Drawings/one.excalidraw.md"), markdown, "utf8");
fs.writeFileSync(path.join(scanVault, "notes/plain.md"), "# Plain note\n", "utf8");
fs.writeFileSync(path.join(scanVault, ".trash/hidden.excalidraw.md"), markdown, "utf8");

const scanController = new PreviewController({
  app: {
    vault: {
      adapter: {
        read: (filePath: string) => fs.promises.readFile(path.join(scanVault, filePath), "utf8"),
      },
    },
  } as unknown as App,
  vaultRoot: scanVault,
  enabled: () => true,
});

const expectedPreview = path.join(scanVault, previewPathFor("Drawings/one.excalidraw.md"));
await scanController.refreshAll();
for (let i = 0; i < 100 && !fs.existsSync(expectedPreview); i++) {
  await new Promise((resolve) => scheduleTimeout(resolve, 20));
}
assert.equal(fs.existsSync(expectedPreview), true, "refreshAll must generate previews for existing notes");
await new Promise((resolve) => scheduleTimeout(resolve, 50));

const previewsDir = path.join(scanVault, "attachments/excalidraw-previews");
const generated = fs.existsSync(previewsDir)
  ? (fs.readdirSync(previewsDir, { recursive: true }) as string[]).filter((name) => name.endsWith(".svg"))
  : [];
assert.deepEqual(generated, [previewPathFor("Drawings/one.excalidraw.md").replace("attachments/excalidraw-previews/", "")]);
scanController.dispose();
fs.rmSync(scanVault, { recursive: true, force: true });

// Repeated edits inside the debounce window collapse into one generation.
const debouncedPath = "Drawings/one.excalidraw.md";
const debouncedReads: string[] = [];
let debouncedGenerations = 0;
const debounceController = new PreviewController({
  app: {
    vault: {
      adapter: {
        read: async (filePath: string) => {
          debouncedReads.push(filePath);
          return markdown;
        },
      },
    },
  } as unknown as App,
  enabled: () => true,
  debounceMs: 15,
  timers: nodeTimers(),
  generator: {
    generate: async () => {
      debouncedGenerations++;
      return "attachments/excalidraw-previews/Drawings/one.svg";
    },
    delete: async () => {},
  },
});
debounceController.schedule(debouncedPath);
debounceController.schedule(debouncedPath);
debounceController.schedule(debouncedPath);
await new Promise((resolve) => scheduleTimeout(resolve, 80));
assert.equal(debouncedGenerations, 1, "debounce must coalesce rapid edits");
assert.deepEqual(debouncedReads, [debouncedPath]);
debounceController.dispose();

console.log("Excalidraw SVG preview checks passed");

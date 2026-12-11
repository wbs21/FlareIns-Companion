import fs from "node:fs";
import { execFileSync } from "node:child_process";

const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
const outDir = "dist";
const bundleName = `flareins-companion-${manifest.version}.zip`;
const files = [
  "main.js",
  "manifest.json",
  "styles.css",
  "versions.json",
  "README-INSTALL.txt",
  "LICENSE",
  "THIRD_PARTY_NOTICES.md",
];

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
for (const file of files) {
  if (!fs.existsSync(file)) throw new Error(`Missing required packaging file: ${file}`);
  fs.copyFileSync(file, `${outDir}/${file}`);
}

if (process.platform === "win32") {
  execFileSync("powershell.exe", [
    "-NoProfile",
    "-Command",
    `Compress-Archive -Path ${files.join(",")} -DestinationPath ${bundleName} -Force`,
  ], { cwd: outDir, stdio: "inherit" });
} else {
  execFileSync("zip", ["-q", "-FS", bundleName, ...files], {
    cwd: outDir,
    stdio: "inherit",
  });
}

console.log(`Created ${outDir}/${bundleName}`);

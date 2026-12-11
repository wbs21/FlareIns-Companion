import fs from "node:fs";

const fail = (message) => {
  console.error(`Release check failed: ${message}`);
  process.exit(1);
};

const readJson = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    fail(`cannot read ${file}: ${error.message}`);
  }
};

const manifest = readJson("manifest.json");
const packageJson = readJson("package.json");
const packageLock = readJson("package-lock.json");
const versions = readJson("versions.json");
const expectedTag = process.argv[2] || process.env.RELEASE_TAG || "";

for (const file of ["README.md", "LICENSE", "manifest.json", "main.js", "versions.json"]) {
  if (!fs.existsSync(file)) fail(`missing ${file}`);
  if (fs.statSync(file).size === 0) fail(`${file} is empty`);
}

if (!/^\d+\.\d+\.\d+$/.test(manifest.version)) {
  fail(`manifest version must use x.y.z: ${manifest.version}`);
}
if (!/^[a-z-]+$/.test(manifest.id) || manifest.id.endsWith("plugin") || manifest.id.includes("obsidian")) {
  fail(`invalid plugin id: ${manifest.id}`);
}
if (manifest.name.length === 0 || manifest.author.length === 0) {
  fail("manifest name and author are required");
}
if (/\bobsidian\b/i.test(manifest.description)) {
  fail("manifest description must not include the word Obsidian");
}
if (manifest.description.length > 250 || !manifest.description.endsWith(".")) {
  fail("manifest description must be at most 250 characters and end with a period");
}
if (manifest.isDesktopOnly !== true) {
  fail("this plugin uses Node.js APIs and must set isDesktopOnly to true");
}
if (packageJson.version !== manifest.version) {
  fail(`package.json version ${packageJson.version} does not match manifest ${manifest.version}`);
}
if (packageJson.name !== manifest.id) {
  fail(`package.json name ${packageJson.name} does not match plugin id ${manifest.id}`);
}
if (packageLock.version !== manifest.version || packageLock.packages?.[""]?.version !== manifest.version) {
  fail("package-lock.json version does not match manifest");
}
if (packageLock.packages?.[""]?.name !== manifest.id) {
  fail("package-lock.json package name does not match plugin id");
}
if (versions[manifest.version] !== manifest.minAppVersion) {
  fail(`versions.json must map ${manifest.version} to ${manifest.minAppVersion}`);
}
if (expectedTag && expectedTag !== manifest.version) {
  fail(`release tag ${expectedTag} must exactly match manifest version ${manifest.version}`);
}

console.log(`Release metadata OK: ${manifest.id} ${manifest.version} (Obsidian ${manifest.minAppVersion}+)`);

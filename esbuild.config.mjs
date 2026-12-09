import esbuild from "esbuild";
import fs from "node:fs";

const watch = process.argv.includes("--watch");
const manifest = JSON.parse(fs.readFileSync("manifest.json", "utf8"));
const licenseBanner = [
  "FlareIns Companion",
  `Version ${manifest.version}`,
  "",
  fs.readFileSync("LICENSE", "utf8").trim(),
  "",
  fs.readFileSync("THIRD_PARTY_NOTICES.md", "utf8").trim(),
].join("\n").replaceAll("*/", "* /");

/** @type {import("esbuild").BuildOptions} */
const options = {
  entryPoints: ["main.ts"],
  bundle: true,
  external: ["obsidian", "electron", "@codemirror/*", "@lezer/*"],
  format: "cjs",
  target: "es2022",
  outfile: "main.js",
  logLevel: "info",
  sourcemap: false,
  platform: "node",
  banner: {
    js: `/*!\n${licenseBanner}\n*/`,
  },
};

if (watch) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log("Watching for changes...");
} else {
  await esbuild.build(options);
}

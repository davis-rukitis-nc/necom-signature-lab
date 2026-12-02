// Quick guardrails for things that break signatures silently. Run: npm run check
import { readFileSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const errors = [];
const fail = (message) => errors.push(message);

for (const file of ["public/app.js", "middleware.js", "scripts/check.mjs"]) {
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  } catch (error) {
    fail(`${file} has a syntax error:\n${error.stderr}`);
  }
}

const app = read("public/app.js");
const appPath = app.match(/const APP_PATH = "([^"]+)"/)?.[1];
const assetBase = app.match(/const ASSET_BASE = `([^`]+)`/)?.[1];

if (!appPath) fail("APP_PATH not found in public/app.js");
if (!assetBase?.startsWith("https://")) fail("ASSET_BASE in public/app.js must be an absolute https:// URL");

// Every logo a preset points at must exist, or pasted signatures show a broken image.
for (const [, file] of app.matchAll(/asset\("([^"]+)"\)/g)) {
  if (!existsSync(new URL(`../public/${file}`, import.meta.url))) fail(`Missing logo file: public/${file}`);
}

// Logo URLs must never be relative or point at hosts other than ASSET_BASE.
const presetBlock = app.slice(app.indexOf("const BRAND_PRESETS"), app.indexOf("const BRAND_COLORS"));
for (const [, url] of presetBlock.matchAll(/:\s*"((?:\/|https?:\/\/)[^"]*\.(?:png|jpe?g|gif|svg|webp))"/g)) {
  fail(`Logo URL must use asset("..."): ${url}`);
}

// The unlisted path must match everywhere it is used.
const appPathUsers = {
  "public/index.html": read("public/index.html"),
  "middleware.js": read("middleware.js"),
  "vercel.json": read("vercel.json"),
  "public/_redirects": read("public/_redirects"),
};
for (const [file, content] of Object.entries(appPathUsers)) {
  if (appPath && !content.includes(appPath)) fail(`${file} does not use APP_PATH ${appPath}`);
}

const html = appPathUsers["public/index.html"];
for (const [, ref] of html.matchAll(/(?:src|href)="(\/[^"]*)"/g)) {
  if (appPath && !ref.startsWith(`${appPath}/`)) fail(`public/index.html: "${ref}" should start with ${appPath}/`);
}
if (!html.includes('name="robots"')) fail("public/index.html is missing the robots noindex meta tag");

try {
  JSON.parse(appPathUsers["vercel.json"]);
} catch (error) {
  fail(`vercel.json is not valid JSON: ${error.message}`);
}

if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):\n- ${errors.join("\n- ")}`);
  process.exit(1);
}
console.log("✓ Signature lab checks passed");

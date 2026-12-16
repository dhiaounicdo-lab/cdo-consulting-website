// Renders the Open Graph (social share) images with headless Chrome.
// Favicons/touch icons come from the official logo artwork and are not regenerated here.
// Usage: npm run images   (requires Google Chrome; set CHROME=/path/to/chrome if needed)
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { logo } from "../src/templates/layout.mjs";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "static/assets/img");
const CANDIDATES = [process.env.CHROME, "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome"].filter(Boolean);
const CHROME = CANDIDATES.find(p => existsSync(p));
if (!CHROME) { console.error("Chrome not found: set CHROME=/path/to/chrome"); process.exit(1); }
const tmp = mkdtempSync(join(tmpdir(), "cdo-img-"));
const assets = pathToFileURL(join(ROOT, "static/assets")).href;

function shot(name, html, w, h) {
  const f = join(tmp, name + ".html");
  writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:Manrope;src:url("/assets/fonts/manrope-latin-wght-normal.woff2");font-weight:200 800}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden}img{display:block;width:100%;height:auto}</style></head><body>${html.replaceAll('"/assets', `"${assets}`).replaceAll(" /assets", ` ${assets}`)}</body></html>`);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files", "--force-device-scale-factor=1", `--window-size=${w},${h}`, `--screenshot=${join(OUT, name + ".png")}`, pathToFileURL(f).href], { stdio: "ignore" });
  console.log("✓", name + ".png");
}

// Editorial card: navy field, gold rule, sans statement. Palette: #14283F · #23466B · #C5A46D.
const og = (lang, title, sub, tag) => `<div style="position:relative;width:1200px;height:630px;background:#14283F;font-family:Manrope,Arial;color:#fff;overflow:hidden">
  <div style="position:absolute;right:0;top:0;bottom:0;width:360px;background:#23466B"></div>
  <div style="position:absolute;right:360px;top:0;bottom:0;width:3px;background:#C5A46D"></div>
  <div style="position:absolute;right:56px;top:64px;width:250px">${logo(lang, "footer")}</div>
  <div style="position:absolute;left:72px;top:96px;width:700px">
    <div style="font:600 17px Manrope,Arial;letter-spacing:.04em;color:#C5A46D;margin-bottom:34px">${tag}</div>
    <div style="font-size:60px;letter-spacing:-.02em;line-height:1.08;font-weight:700">${title}</div>
    <div style="width:72px;height:3px;background:#C5A46D;margin:38px 0 30px"></div>
    <div style="font:24px/1.45 Manrope,Arial;color:#D5DCE5">${sub}</div></div>
  <div style="position:absolute;left:72px;bottom:48px;font:20px Manrope,Arial;color:#A9B6C6">consulting-cdo.com</div></div>`;

shot("og-fr", og("fr", "Des chiffres fiables.<br><span style=\"color:#E2C893;font-weight:400\">Des décisions éclairées.</span>", "Conseil financier, stratégique et organisationnel pour les dirigeants, les PME, les ETI et les groupes.", "CDO Consulting"), 1200, 630);
shot("og-en", og("en", "Reliable figures.<br><span style=\"color:#E2C893;font-weight:400\">Informed decisions.</span>", "Financial, strategic and organisational consulting for business leaders, SMEs and groups.", "CDO Consulting"), 1200, 630);

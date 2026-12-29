// Builds a static, single-player copy of this fork for GitHub Pages into
// static/. It uses its own artwork and name, and loads nothing from OpenFront
// or any third party. Run with: npm run build-pages
import { execFileSync } from "child_process";
import fs from "fs";
import path from "path";

const NAME = "Expanded Naval Forces and Land Defence";
const SOURCE = "https://github.com/cmdjc/OpenFrontIO/tree/pages/play";
const out = path.resolve("static");

Object.assign(process.env, {
  CDN_BASE: process.env.CDN_BASE ?? "/OpenFrontIO",
  PROPRIETARY_DIR: "pages/assets",
  GAME_ENV: "prod",
  // .invalid never resolves, so there is no account or shop service to reach.
  DOMAIN: "invalid",
  TURNSTILE_SITE_KEY: "1x00000000000000000000AA",
  GIT_COMMIT: execFileSync("git", ["rev-parse", "HEAD"]).toString().trim(),
});

fs.rmSync(out, { recursive: true, force: true });
execFileSync("npx", ["vite", "build"], { stdio: "inherit" });

const { renderHtmlContent } = await import("../src/server/RenderHtml");
let html = await renderHtmlContent(path.join(out, "index.html"), {
  perServer: false,
});

// Ads, analytics, captcha and portal SDKs.
html = html
  // Turns the page's loader for third-party scripts into a no-op.
  .replace("if (window.__onPoki) return;", "return;")
  .replace(/<script\s+src="https?:[\s\S]*?<\/script>/g, "")
  .replace(/<script id="HgWESkOz"[\s\S]*?<\/script>/g, "")
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, "");
html = html
  .replace(/<link rel="canonical"[^>]*>/, "")
  .replace(/<meta property="og:url"[^>]*>/, "")
  .replace(/<title[^>]*>[\s\S]*?<\/title>/, `<title>${NAME}</title>`)
  // Nothing leaves the page's own origin, whatever a script tries.
  .replace(
    "<head>",
    `<head>
    <meta http-equiv="Content-Security-Policy" content="default-src 'self' data: blob:; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; connect-src 'self' data: blob:; worker-src 'self' blob:; frame-src 'none'" />`,
  )
  // Menus that need OpenFront's services, and links that would pass this off
  // as the official game.
  .replace(
    "</head>",
    `<style>
      [data-page="page-item-store"], [data-page="page-inventory"],
      [data-page="page-leaderboard"], [data-page="page-clan"],
      [data-page="page-scenarios"], nav > .relative:has(> .nav-menu-item),
      #game-version, username-input .use-verified, nav-account-menu,
      steam-wishlist, steam-wishlist-button, news-box, streaming-now,
      cosmetic-background, home-xp-booster, footer a { display: none !important; }
    </style></head>`,
  )
  .replace(
    "</body>",
    `<div style="position:fixed;left:8px;bottom:4px;z-index:5;font:11px sans-serif;opacity:.7;color:#fff">
      Unofficial fork · © OpenFront and Contributors ·
      <a href="${SOURCE}" style="text-decoration:underline">source (AGPL)</a>
    </div>
  </body>`,
  );
fs.writeFileSync(path.join(out, "index.html"), html);

// The page title is translated after load, from each language file.
const langDir = path.join(out, "_assets", "lang");
for (const file of fs.readdirSync(langDir)) {
  if (!file.endsWith(".json")) continue;
  const lang = JSON.parse(fs.readFileSync(path.join(langDir, file), "utf-8"));
  if (lang.main?.title) lang.main.title = NAME;
  fs.writeFileSync(path.join(langDir, file), JSON.stringify(lang));
}
fs.writeFileSync(path.join(out, ".nojekyll"), "");
console.log(`Built ${NAME} in ${out}`);

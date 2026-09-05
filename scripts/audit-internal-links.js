const fs = require("fs");
const path = require("path");

console.log("Auditing all internal links across the codebase...");

// Gather all existing routes
const routes = new Set();
routes.add("/");
routes.add("/tools");
routes.add("/about");
routes.add("/privacy");
routes.add("/terms");
routes.add("/es");
routes.add("/es/herramientas");
routes.add("/es/sobre-nosotros");
routes.add("/es/privacidad");
routes.add("/es/terminos");
routes.add("/de");
routes.add("/de/werkzeuge");
routes.add("/de/ueber-uns");
routes.add("/de/datenschutz");
routes.add("/de/nutzungsbedingungen");

const { SLUG_MAP } = require("../src/lib/slug-map");
for (const m of SLUG_MAP) {
  routes.add(`/tools/${m.enSlug}`);
  routes.add(`/es/herramientas/${m.esSlug}`);
  routes.add(`/de/werkzeuge/${m.deSlug}`);
}

console.log(`Total valid routes: ${routes.size}`);

// Recursively find all tsx files under src/
function getFiles(dir) {
  const subdirs = fs.readdirSync(dir);
  const files = [];
  for (const s of subdirs) {
    const res = path.join(dir, s);
    if (fs.statSync(res).isDirectory()) {
      files.push(...getFiles(res));
    } else if (res.endsWith(".tsx") || res.endsWith(".ts")) {
      files.push(res);
    }
  }
  return files;
}

const files = getFiles("src");
let brokenLinks = 0;

for (const file of files) {
  const content = fs.readFileSync(file, "utf-8");
  // Find href="..."
  const hrefRegex = /href=["'](\/[^"']*)["']/g;
  let match;
  while ((match = hrefRegex.exec(content)) !== null) {
    let link = match[1].split("?")[0].split("#")[0].replace(/\/+$/, "") || "/";
    if (link.startsWith("/_") || link.startsWith("/api") || link.includes("${")) continue; // dynamic or system
    if (!routes.has(link)) {
      console.error(`[BROKEN LINK] in ${file}: "${link}" not in route list!`);
      brokenLinks++;
    }
  }
}

if (brokenLinks === 0) {
  console.log("SUCCESS: 0 broken internal links! All internal hrefs resolve to valid live routes.");
} else {
  console.error(`Total broken links found: ${brokenLinks}`);
}
const fs = require("fs");
const path = require("path");

const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

const spanishMarkers = [
  " de ", " en ", " por ", " para ", " con ", " sin ", " tu ", " su ", " los ", " las ", " una ", " uno ", " del ", " al ",
  "GANANCIA", "PÉRDIDA", "Usar como", "Punto de equilibrio", "El DCA", "La inversión", "Rendimiento real"
];

const found = [];
for (const m of SLUG_MAP) {
  const p = path.join("src/app/vi/cong-cu", m.viSlug, "client.tsx");
  if (!fs.existsSync(p)) continue;
  const content = fs.readFileSync(p, "utf-8");
  const lines = content.split("\n");
  lines.forEach((line, idx) => {
    // Skip import or code lines where 'del' or 'de' might be in variable names or imports
    if (line.includes("import ") || line.includes("delete ")) return;
    for (const sm of spanishMarkers) {
      if (line.includes(sm)) {
        found.push({ slug: m.viSlug, lineNo: idx + 1, marker: sm, text: line.trim() });
        break;
      }
    }
  });
}

console.log(`Found ${found.length} occurrences with potential Spanish markers:`);
found.forEach(f => console.log(`[${f.slug}:${f.lineNo}] (${f.marker}) ${f.text}`));

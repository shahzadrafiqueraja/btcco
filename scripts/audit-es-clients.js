const fs = require("fs");
const path = require("path");

const esDir = "src/app/es/herramientas";
const tools = fs.readdirSync(esDir).filter(f => fs.statSync(path.join(esDir, f)).isDirectory());

console.log(`Auditing ${tools.length} Spanish tool folders...`);

let issues = 0;
for (const tool of tools) {
  const clientPath = path.join(esDir, tool, "client.tsx");
  if (!fs.existsSync(clientPath)) continue;

  const content = fs.readFileSync(clientPath, "utf-8");
  if (content.includes("Contenido Educativo") || content.includes("Preguntas Frecuentes") || content.includes("<ToolEducational")) {
    console.log(`[DUPLICATE CONTENT IN ES CLIENT]: ${tool}/client.tsx`);
    issues++;
  }
}
console.log(`Total duplicate content issues in Spanish clients: ${issues}`);
const fs = require("fs");
const path = require("path");

const toolsDir = "src/app/de/werkzeuge";
const tools = fs.readdirSync(toolsDir).filter(f => fs.statSync(path.join(toolsDir, f)).isDirectory());

console.log(`Auditing ${tools.length} German tool folders...`);

let totalIssues = 0;

const suspiciousPatterns = [
  { name: "Trailing English/Spanish FAQ in client", regex: /Preguntas Frecuentes|Frequently Asked Questions|FAQPage/i },
  { name: "Trailing Educational in client", regex: /ToolEducational|Guía Completa|What Is A Bitcoin/i },
  { name: "Spanish Button Leak", regex: /Calcular Resultados|Reiniciar/i },
  { name: "Spanish Label Leak", regex: /Precio de Entrada|Monto Invertido|Comisión de Compra|Comisión de Salida/i },
  { name: "English Button Leak", regex: /Calculate Results|Reset All/i },
];

for (const tool of tools) {
  const clientPath = path.join(toolsDir, tool, "client.tsx");
  const pagePath = path.join(toolsDir, tool, "page.tsx");

  if (!fs.existsSync(clientPath)) {
    console.log(`ERROR: Missing client.tsx in ${tool}`);
    totalIssues++;
    continue;
  }
  if (!fs.existsSync(pagePath)) {
    console.log(`ERROR: Missing page.tsx in ${tool}`);
    totalIssues++;
    continue;
  }

  const clientContent = fs.readFileSync(clientPath, "utf-8");
  for (const p of suspiciousPatterns) {
    if (p.regex.test(clientContent)) {
      console.log(`[ALERT] ${tool}/client.tsx matched "${p.name}"`);
      totalIssues++;
    }
  }
}

console.log(`Audit finished. Total suspicious issues: ${totalIssues}`);
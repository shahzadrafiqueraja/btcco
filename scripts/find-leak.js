const fs = require("fs");
const content = fs.readFileSync("src/app/de/werkzeuge/krypto-liquidations-rechner/client.tsx", "utf-8");
const lines = content.split("\n");
lines.forEach((l, i) => {
  if (/Precio de Entrada|Monto Invertido|Comisión de Compra|Comisión de Salida/i.test(l)) {
    console.log("Line " + (i + 1) + ": " + l.trim());
  }
});
const fs = require("fs");

// 1. src/app/page.tsx
let pEn = fs.readFileSync("src/app/page.tsx", "utf-8");
pEn = pEn.replace(
  `  alternates: {
    canonical: "https://btcco.online",
  },`,
  `  alternates: {
    canonical: "https://btcco.online",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      "x-default": "https://btcco.online",
    },
  },`
);
fs.writeFileSync("src/app/page.tsx", pEn, "utf-8");

// 2. src/app/tools/page.tsx
let tEn = fs.readFileSync("src/app/tools/page.tsx", "utf-8");
tEn = tEn.replace(
  `  alternates: { canonical: "https://btcco.online/tools" },`,
  `  alternates: {
    canonical: "https://btcco.online/tools",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      "x-default": "https://btcco.online/tools",
    },
  },`
);
fs.writeFileSync("src/app/tools/page.tsx", tEn, "utf-8");

// 3. src/app/about/page.tsx
let aEn = fs.readFileSync("src/app/about/page.tsx", "utf-8");
aEn = aEn.replace(
  `  alternates: { canonical: "https://btcco.online/about" },`,
  `  alternates: {
    canonical: "https://btcco.online/about",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      "x-default": "https://btcco.online/about",
    },
  },`
);
fs.writeFileSync("src/app/about/page.tsx", aEn, "utf-8");

// 4. src/app/privacy/page.tsx
let prEn = fs.readFileSync("src/app/privacy/page.tsx", "utf-8");
prEn = prEn.replace(
  `  alternates: { canonical: "https://btcco.online/privacy" },`,
  `  alternates: {
    canonical: "https://btcco.online/privacy",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      "x-default": "https://btcco.online/privacy",
    },
  },`
);
fs.writeFileSync("src/app/privacy/page.tsx", prEn, "utf-8");

// 5. src/app/terms/page.tsx
let trEn = fs.readFileSync("src/app/terms/page.tsx", "utf-8");
trEn = trEn.replace(
  `  alternates: { canonical: "https://btcco.online/terms" },`,
  `  alternates: {
    canonical: "https://btcco.online/terms",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      "x-default": "https://btcco.online/terms",
    },
  },`
);
fs.writeFileSync("src/app/terms/page.tsx", trEn, "utf-8");

// 6. src/app/es/page.tsx
let pEs = fs.readFileSync("src/app/es/page.tsx", "utf-8");
if (!pEs.includes('de: "https://btcco.online/de"')) {
  pEs = pEs.replace(
    `      es: "https://btcco.online/es",`,
    `      es: "https://btcco.online/es",\n      de: "https://btcco.online/de",`
  );
  fs.writeFileSync("src/app/es/page.tsx", pEs, "utf-8");
}

// 7. src/app/es/herramientas/page.tsx
let hEs = fs.readFileSync("src/app/es/herramientas/page.tsx", "utf-8");
if (!hEs.includes('de: "https://btcco.online/de/werkzeuge"')) {
  hEs = hEs.replace(
    `      es: "https://btcco.online/es/herramientas",`,
    `      es: "https://btcco.online/es/herramientas",\n      de: "https://btcco.online/de/werkzeuge",`
  );
  fs.writeFileSync("src/app/es/herramientas/page.tsx", hEs, "utf-8");
}

// 8. src/app/es/sobre-nosotros/page.tsx
let sEs = fs.readFileSync("src/app/es/sobre-nosotros/page.tsx", "utf-8");
if (!sEs.includes('de: "https://btcco.online/de/ueber-uns"')) {
  sEs = sEs.replace(
    `      es: "https://btcco.online/es/sobre-nosotros",`,
    `      es: "https://btcco.online/es/sobre-nosotros",\n      de: "https://btcco.online/de/ueber-uns",`
  );
  fs.writeFileSync("src/app/es/sobre-nosotros/page.tsx", sEs, "utf-8");
}

// 9. src/app/es/privacidad/page.tsx
let prEs = fs.readFileSync("src/app/es/privacidad/page.tsx", "utf-8");
if (!prEs.includes('de: "https://btcco.online/de/datenschutz"')) {
  prEs = prEs.replace(
    `      es: "https://btcco.online/es/privacidad",`,
    `      es: "https://btcco.online/es/privacidad",\n      de: "https://btcco.online/de/datenschutz",`
  );
  fs.writeFileSync("src/app/es/privacidad/page.tsx", prEs, "utf-8");
}

// 10. src/app/es/terminos/page.tsx
let tEs = fs.readFileSync("src/app/es/terminos/page.tsx", "utf-8");
if (!tEs.includes('de: "https://btcco.online/de/nutzungsbedingungen"')) {
  tEs = tEs.replace(
    `      es: "https://btcco.online/es/terminos",`,
    `      es: "https://btcco.online/es/terminos",\n      de: "https://btcco.online/de/nutzungsbedingungen",`
  );
  fs.writeFileSync("src/app/es/terminos/page.tsx", tEs, "utf-8");
}

console.log("Updated all 10 core pages across EN and ES with full reciprocal hreflang annotations!");
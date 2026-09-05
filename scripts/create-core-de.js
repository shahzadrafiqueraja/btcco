const fs = require("fs");

fs.mkdirSync("src/app/de/werkzeuge", { recursive: true });
fs.mkdirSync("src/app/de/ueber-uns", { recursive: true });
fs.mkdirSync("src/app/de/datenschutz", { recursive: true });
fs.mkdirSync("src/app/de/nutzungsbedingungen", { recursive: true });

// 1. src/app/de/page.tsx
let p = fs.readFileSync("src/app/es/page.tsx", "utf-8");
p = p.replace(/ToolsGridEs/g, "ToolsGridDe");
p = p.replace("HomePageEs", "HomePageDe");
p = p.replace("BTCCO — Herramientas Gratuitas de Bitcoin y Criptomonedas", "BTCCO — Kostenlose Bitcoin & Krypto-Werkzeuge");
p = p.replace("Suite gratuita de herramientas para Bitcoin y cripto: calculadora de ganancias, simulador DCA, conversor de satoshis, liquidación de futuros, índice de miedo y codicia y más. Sin registro.", "Kostenlose Suite professioneller Bitcoin- und Krypto-Rechner: Gewinnrechner, Sparplan (DCA), Satoshi-Umrechner, Steuerrechner (§ 23 EStG), Fear & Greed Index und mehr. Ohne Registrierung.");
p = p.replace('es: "https://btcco.online/es",', 'es: "https://btcco.online/es",\n      de: "https://btcco.online/de",');
p = p.replace('url: "https://btcco.online/es",', 'url: "https://btcco.online/de",');
p = p.replace('locale: "es_ES",', 'locale: "de_DE",');
p = p.replace("Calculadoras profesionales y convertidores de cripto que otras plataformas cobran — 100% gratis y sin registros.", "Professionelle Krypto-Rechner und Analyse-Tools, für die andere Plattformen Abos verlangen — 100 % kostenlos und ohne Login.");
p = p.replace("BTCCO — Herramientas Gratuitas de Bitcoin y Cripto", "BTCCO — Kostenlose Bitcoin & Krypto-Werkzeuge");
p = p.replace("Herramientas y calculadoras de Bitcoin profesionales sin muros de pago.", "Professionelle Bitcoin-Tools und Rechner ohne Bezahlschranke.");
p = p.replace("Gratis para siempre · Sin necesidad de registro", "Für immer kostenlos · Keine Registrierung erforderlich");
p = p.replace("Herramientas Gratuitas de Bitcoin y Criptomonedas", "Kostenlose Bitcoin & Krypto-Werkzeuge");
p = p.replace("Utilidades de nivel profesional por las que otros cobran suscripciones — completamente gratis, precisas, veloces y diseñadas para traders e inversores de todo el mundo.", "Professionelle Finanzwerkzeuge, für die andere Plattformen teure Abonnements verlangen — absolut kostenlos, präzise, sekundenschnell und für Anleger und Trader im gesamten DACH-Raum optimiert.");
p = p.replace("#herramientas", "#werkzeuge");
p = p.replace("Explorar Herramientas", "Werkzeuge entdecken");
p = p.replace("/es/herramientas/calculadora-ganancias-bitcoin", "/de/werkzeuge/bitcoin-gewinn-rechner");
p = p.replace("Calculadora de Ganancias →", "Gewinnrechner öffnen →");
p = p.replace('label="Precio de Bitcoin en Vivo" lang="es"', 'label="Bitcoin Live-Kurs" lang="de"');
p = p.replace("📊 Análisis de Mercado de Bitcoin en Vivo", "📊 Live Bitcoin Markt-Dashboard");
p = p.replace("Señales técnicas y fundamentales en tiempo real", "Echtzeit-Signale & fundamentale Kennzahlen");
p = p.replace('lang="es"', 'lang="de"');
p = p.replace('id="herramientas"', 'id="werkzeuge"');
p = p.replace("Todas las Herramientas", "Alle Werkzeuge");
p = p.replace("Calculadoras financieras, indicadores de sentimiento, convertidores de unidades y análisis de red.", "Finanzrechner, Stimmungsindikatoren, Währungsumrechner und On-Chain-Netzwerkanalysen.");
fs.writeFileSync("src/app/de/page.tsx", p, "utf-8");

// 2. src/app/de/werkzeuge/page.tsx
let w = fs.readFileSync("src/app/es/herramientas/page.tsx", "utf-8");
w = w.replace(/ToolsGridEs/g, "ToolsGridDe");
w = w.replace("HerramientasPageEs", "WerkzeugePageDe");
w = w.replace("Todas las Herramientas de Bitcoin y Criptomonedas Gratuitas | BTCCO", "Alle kostenlosen Bitcoin & Krypto-Werkzeuge | BTCCO");
w = w.replace('canonical: "https://btcco.online/es/herramientas"', 'canonical: "https://btcco.online/de/werkzeuge"');
w = w.replace('es: "https://btcco.online/es/herramientas",', 'es: "https://btcco.online/es/herramientas",\n      de: "https://btcco.online/de/werkzeuge",');
w = w.replace("Todas las Herramientas de Bitcoin y Cripto", "Alle Bitcoin- und Krypto-Werkzeuge");
w = w.replace("calculadoras financieras, convertidores, estimadores de comisiones y herramientas de análisis técnico. 100% gratuitas y sin registro.", "Rechner, Umrechner, Gebühren-Schätzer und technische Analyse-Tools. 100 % kostenlos und ohne Registrierung.");
fs.writeFileSync("src/app/de/werkzeuge/page.tsx", w, "utf-8");

// 3. src/app/de/ueber-uns/page.tsx
let u = fs.readFileSync("src/app/es/sobre-nosotros/page.tsx", "utf-8");
u = u.replace("SobreNosotrosPage", "UeberUnsPage");
u = u.replace("Sobre Nosotros — Quiénes Somos y Nuestra Misión | BTCCO", "Über uns — Wer steht hinter BTCCO? | BTCCO");
u = u.replace('canonical: "https://btcco.online/es/sobre-nosotros"', 'canonical: "https://btcco.online/de/ueber-uns"');
u = u.replace('es: "https://btcco.online/es/sobre-nosotros",', 'es: "https://btcco.online/es/sobre-nosotros",\n      de: "https://btcco.online/de/ueber-uns",');
u = u.replace("Sobre BTCCO y Nuestra Misión", "Über BTCCO & Unsere Mission");
u = u.replace("/es/herramientas", "/de/werkzeuge");
u = u.replace("Explorar Todas las Herramientas →", "Zu allen Werkzeugen →");
fs.writeFileSync("src/app/de/ueber-uns/page.tsx", u, "utf-8");

// 4. src/app/de/datenschutz/page.tsx
let d = fs.readFileSync("src/app/es/privacidad/page.tsx", "utf-8");
d = d.replace("PrivacidadPage", "DatenschutzPage");
d = d.replace("Política de Privacidad | BTCCO", "Datenschutzerklärung (DSGVO) | BTCCO");
d = d.replace('canonical: "https://btcco.online/es/privacidad"', 'canonical: "https://btcco.online/de/datenschutz"');
d = d.replace('es: "https://btcco.online/es/privacidad",', 'es: "https://btcco.online/es/privacidad",\n      de: "https://btcco.online/de/datenschutz",');
d = d.replace("Política de Privacidad", "Datenschutzerklärung (DSGVO)");
fs.writeFileSync("src/app/de/datenschutz/page.tsx", d, "utf-8");

// 5. src/app/de/nutzungsbedingungen/page.tsx
let t = fs.readFileSync("src/app/es/terminos/page.tsx", "utf-8");
t = t.replace("TerminosPage", "NutzungsbedingungenPage");
t = t.replace("Términos de Servicio | BTCCO", "Nutzungsbedingungen & Haftungsausschluss | BTCCO");
t = t.replace('canonical: "https://btcco.online/es/terminos"', 'canonical: "https://btcco.online/de/nutzungsbedingungen"');
t = t.replace('es: "https://btcco.online/es/terminos",', 'es: "https://btcco.online/es/terminos",\n      de: "https://btcco.online/de/nutzungsbedingungen",');
t = t.replace("Términos de Servicio", "Nutzungsbedingungen & Haftungsausschluss");
fs.writeFileSync("src/app/de/nutzungsbedingungen/page.tsx", t, "utf-8");

console.log("Successfully created all 5 core German pages!");
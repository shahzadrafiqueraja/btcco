const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports
c = c.replace(
  '  getFrUrlForPtSlug,\n',
  '  getFrUrlForPtSlug,\n  getItUrlForEnSlug,\n  getItUrlForEsSlug,\n  getItUrlForDeSlug,\n  getItUrlForFrSlug,\n  getItUrlForPtSlug,\n  getEnUrlForItSlug,\n  getEsUrlForItSlug,\n  getDeUrlForItSlug,\n  getFrUrlForItSlug,\n  getPtUrlForItSlug,\n'
);

// 2. isIt
c = c.replace('const isPt = cleanPath.startsWith("/pt");', 'const isPt = cleanPath.startsWith("/pt");\n  const isIt = cleanPath.startsWith("/it");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";',
  'document.documentElement.lang = isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";'
);
c = c.replace('}, [isDe, isEs, isFr, isPt]);', '}, [isDe, isEs, isFr, isPt, isIt]);');

// 4. let itUrl
c = c.replace('let ptUrl = "/pt";', 'let ptUrl = "/pt";\n  let itUrl = "/it";');

// 5. Italian routing block
const itBlock = `  if (isIt) {
    itUrl = cleanPath;

    if (cleanPath === "/it") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
    } else if (cleanPath.startsWith("/it/strumenti/")) {
      const itSlug = cleanPath.replace("/it/strumenti/", "");
      enUrl = getEnUrlForItSlug(itSlug);
      esUrl = getEsUrlForItSlug(itSlug);
      deUrl = getDeUrlForItSlug(itSlug);
      frUrl = getFrUrlForItSlug(itSlug);
      ptUrl = getPtUrlForItSlug(itSlug);
    } else if (cleanPath === "/it/strumenti") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
    } else if (cleanPath === "/it/chi-siamo") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
    } else if (cleanPath === "/it/privacy") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
    } else if (cleanPath === "/it/termini") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
    } else {
      enUrl = cleanPath.replace(/^\\/it/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isPt) {', itBlock + 'if (isPt) {');

// 6. Add itUrl to PT block
c = c.replace('      frUrl = "/fr";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {', '      frUrl = "/fr";\n      itUrl = "/it";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace('      frUrl = getFrUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {', '      frUrl = getFrUrlForPtSlug(ptSlug);\n      itUrl = getItUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace('      frUrl = "/fr/outils";\n    } else if (cleanPath === "/pt/sobre-nos") {', '      frUrl = "/fr/outils";\n      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace('      frUrl = "/fr/a-propos";\n    } else if (cleanPath === "/pt/privacidade") {', '      frUrl = "/fr/a-propos";\n      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace('      frUrl = "/fr/confidentialite";\n    } else if (cleanPath === "/pt/termos") {', '      frUrl = "/fr/confidentialite";\n      itUrl = "/it/privacy";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace('      frUrl = "/fr/conditions";\n    } else {', '      frUrl = "/fr/conditions";\n      itUrl = "/it/termini";\n    } else {');
c = c.replace('      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {', '      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;\n      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {');

// 7. Add itUrl to FR block
c = c.replace('      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      ptUrl = "/pt";\n      itUrl = "/it";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      ptUrl = getPtUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      ptUrl = getPtUrlForFrSlug(frSlug);\n      itUrl = getItUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/fr/a-propos") {', '      ptUrl = "/pt/ferramentas";\n      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/fr/confidentialite") {', '      ptUrl = "/pt/sobre-nos";\n      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/fr/conditions") {', '      ptUrl = "/pt/privacidade";\n      itUrl = "/it/privacy";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      ptUrl = "/pt/termos";\n    } else {', '      ptUrl = "/pt/termos";\n      itUrl = "/it/termini";\n    } else {');
c = c.replace('      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 8. Add itUrl to DE block
c = c.replace('      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      ptUrl = "/pt";\n      itUrl = "/it";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      ptUrl = getPtUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      ptUrl = getPtUrlForDeSlug(deSlug);\n      itUrl = getItUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/de/ueber-uns") {', '      ptUrl = "/pt/ferramentas";\n      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/de/datenschutz") {', '      ptUrl = "/pt/sobre-nos";\n      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      ptUrl = "/pt/privacidade";\n      itUrl = "/it/privacy";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      ptUrl = "/pt/termos";\n    } else {', '      ptUrl = "/pt/termos";\n      itUrl = "/it/termini";\n    } else {');
c = c.replace('      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 9. Add itUrl to ES block
c = c.replace('      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      ptUrl = "/pt";\n      itUrl = "/it";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      ptUrl = getPtUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      ptUrl = getPtUrlForEsSlug(esSlug);\n      itUrl = getItUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      ptUrl = "/pt/ferramentas";\n      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/es/privacidad") {', '      ptUrl = "/pt/sobre-nos";\n      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/es/terminos") {', '      ptUrl = "/pt/privacidade";\n      itUrl = "/it/privacy";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      ptUrl = "/pt/termos";\n    } else {', '      ptUrl = "/pt/termos";\n      itUrl = "/it/termini";\n    } else {');
c = c.replace('      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 10. Add itUrl to EN block
c = c.replace('      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/tools/")) {', '      ptUrl = "/pt";\n      itUrl = "/it";\n    } else if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      ptUrl = getPtUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      ptUrl = getPtUrlForEnSlug(enSlug);\n      itUrl = getItUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/about") {', '      ptUrl = "/pt/ferramentas";\n      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/about") {');
c = c.replace('      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/privacy") {', '      ptUrl = "/pt/sobre-nos";\n      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/terms") {', '      ptUrl = "/pt/privacidade";\n      itUrl = "/it/privacy";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      ptUrl = "/pt/termos";\n    } else {', '      ptUrl = "/pt/termos";\n      itUrl = "/it/termini";\n    } else {');
c = c.replace('      ptUrl = `/pt${cleanPath}`;\n    }', '      ptUrl = `/pt${cleanPath}`;\n      itUrl = `/it${cleanPath}`;\n    }');

// 11. Labels and Hrefs
c = c.replace('const homeHref = isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";', 'const homeHref = isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";');
c = c.replace('const toolsHref = isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";', 'const toolsHref = isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";');
c = c.replace('const homeLabel = isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";', 'const homeLabel = isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";');
c = c.replace('const toolsLabel = isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";', 'const toolsLabel = isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";');
c = c.replace('const langLabel = isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";', 'const langLabel = isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";');

// 12. Dropdown condition for EN
c = c.replace('!isEs && !isDe && !isFr && !isPt ?', '!isEs && !isDe && !isFr && !isPt && !isIt ?');
c = c.replace('!isEs && !isDe && !isFr && !isPt && <span', '!isEs && !isDe && !isFr && !isPt && !isIt && <span');

// 13. Dropdown Italian item
const itDropdown = `                <a
                  href={itUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isIt ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇮🇹</span>
                    <span>Italiano</span>
                  </span>
                  {isIt && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={ptUrl}', itDropdown + '\n                <a\n                  href={ptUrl}');

// 14. Mobile Drawer
c = c.replace('isPt ? "Idioma / Language" :', 'isIt ? "Lingua / Language" : isPt ? "Idioma / Language" :');
c = c.replace('!isEs && !isDe && !isFr && !isPt\n', '!isEs && !isDe && !isFr && !isPt && !isIt\n');
c = c.replace('grid-cols-5', 'grid-cols-6');

const itMobile = `                <a
                  href={itUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isIt
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇮🇹</span>
                  <span>IT</span>
                </a>`;

c = c.replace('                <a\n                  href={ptUrl}', itMobile + '\n                <a\n                  href={ptUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Updated Header.tsx with 6-way language switching!");
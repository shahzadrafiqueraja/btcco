const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports
c = c.replace(
  '  getPtUrlForItSlug,\n',
  '  getPtUrlForItSlug,\n  getNlUrlForEnSlug,\n  getNlUrlForEsSlug,\n  getNlUrlForDeSlug,\n  getNlUrlForFrSlug,\n  getNlUrlForPtSlug,\n  getNlUrlForItSlug,\n  getEnUrlForNlSlug,\n  getEsUrlForNlSlug,\n  getDeUrlForNlSlug,\n  getFrUrlForNlSlug,\n  getPtUrlForNlSlug,\n  getItUrlForNlSlug,\n'
);

// 2. isNl
c = c.replace('const isIt = cleanPath.startsWith("/it");', 'const isIt = cleanPath.startsWith("/it");\n  const isNl = cleanPath.startsWith("/nl");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";',
  'document.documentElement.lang = isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";'
);
c = c.replace('}, [isDe, isEs, isFr, isPt, isIt]);', '}, [isDe, isEs, isFr, isPt, isIt, isNl]);');

// 4. let nlUrl
c = c.replace('let itUrl = "/it";', 'let itUrl = "/it";\n  let nlUrl = "/nl";');

// 5. Dutch routing block
const nlBlock = `  if (isNl) {
    nlUrl = cleanPath;

    if (cleanPath === "/nl") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
    } else if (cleanPath.startsWith("/nl/tools/")) {
      const nlSlug = cleanPath.replace("/nl/tools/", "");
      enUrl = getEnUrlForNlSlug(nlSlug);
      esUrl = getEsUrlForNlSlug(nlSlug);
      deUrl = getDeUrlForNlSlug(nlSlug);
      frUrl = getFrUrlForNlSlug(nlSlug);
      ptUrl = getPtUrlForNlSlug(nlSlug);
      itUrl = getItUrlForNlSlug(nlSlug);
    } else if (cleanPath === "/nl/tools") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
    } else if (cleanPath === "/nl/over-ons") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
    } else if (cleanPath === "/nl/privacy") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
    } else if (cleanPath === "/nl/voorwaarden") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
    } else {
      enUrl = cleanPath.replace(/^\\/nl/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isIt) {', nlBlock + 'if (isIt) {');

// 6. Add nlUrl to IT block
c = c.replace('      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {', '      ptUrl = "/pt";\n      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {');
c = c.replace('      ptUrl = getPtUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {', '      ptUrl = getPtUrlForItSlug(itSlug);\n      nlUrl = getNlUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {');
c = c.replace('      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/it/chi-siamo") {', '      ptUrl = "/pt/ferramentas";\n      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/it/chi-siamo") {');
c = c.replace('      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/it/privacy") {', '      ptUrl = "/pt/sobre-nos";\n      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/it/privacy") {');
c = c.replace('      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/it/termini") {', '      ptUrl = "/pt/privacidade";\n      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/it/termini") {');
c = c.replace('      ptUrl = "/pt/termos";\n    } else {', '      ptUrl = "/pt/termos";\n      nlUrl = "/nl/voorwaarden";\n    } else {');
c = c.replace('      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {', '      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {');

// 7. Add nlUrl to PT block
c = c.replace('      itUrl = "/it";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {', '      itUrl = "/it";\n      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace('      itUrl = getItUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {', '      itUrl = getItUrlForPtSlug(ptSlug);\n      nlUrl = getNlUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace('      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/pt/sobre-nos") {', '      itUrl = "/it/strumenti";\n      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace('      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/pt/privacidade") {', '      itUrl = "/it/chi-siamo";\n      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace('      itUrl = "/it/privacy";\n    } else if (cleanPath === "/pt/termos") {', '      itUrl = "/it/privacy";\n      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace('      itUrl = "/it/termini";\n    } else {', '      itUrl = "/it/termini";\n      nlUrl = "/nl/voorwaarden";\n    } else {');
c = c.replace('      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {', '      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {');

// 8. Add nlUrl to FR block
c = c.replace('      itUrl = "/it";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      itUrl = "/it";\n      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      itUrl = getItUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      itUrl = getItUrlForFrSlug(frSlug);\n      nlUrl = getNlUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/fr/a-propos") {', '      itUrl = "/it/strumenti";\n      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/fr/confidentialite") {', '      itUrl = "/it/chi-siamo";\n      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      itUrl = "/it/privacy";\n    } else if (cleanPath === "/fr/conditions") {', '      itUrl = "/it/privacy";\n      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      itUrl = "/it/termini";\n    } else {', '      itUrl = "/it/termini";\n      nlUrl = "/nl/voorwaarden";\n    } else {');
c = c.replace('      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 9. Add nlUrl to DE block
c = c.replace('      itUrl = "/it";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      itUrl = "/it";\n      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      itUrl = getItUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      itUrl = getItUrlForDeSlug(deSlug);\n      nlUrl = getNlUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/de/ueber-uns") {', '      itUrl = "/it/strumenti";\n      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/de/datenschutz") {', '      itUrl = "/it/chi-siamo";\n      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      itUrl = "/it/privacy";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      itUrl = "/it/privacy";\n      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      itUrl = "/it/termini";\n    } else {', '      itUrl = "/it/termini";\n      nlUrl = "/nl/voorwaarden";\n    } else {');
c = c.replace('      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 10. Add nlUrl to ES block
c = c.replace('      itUrl = "/it";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      itUrl = "/it";\n      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      itUrl = getItUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      itUrl = getItUrlForEsSlug(esSlug);\n      nlUrl = getNlUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      itUrl = "/it/strumenti";\n      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/es/privacidad") {', '      itUrl = "/it/chi-siamo";\n      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      itUrl = "/it/privacy";\n    } else if (cleanPath === "/es/terminos") {', '      itUrl = "/it/privacy";\n      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      itUrl = "/it/termini";\n    } else {', '      itUrl = "/it/termini";\n      nlUrl = "/nl/voorwaarden";\n    } else {');
c = c.replace('      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 11. Add nlUrl to EN block
c = c.replace('      itUrl = "/it";\n    } else if (cleanPath.startsWith("/tools/")) {', '      itUrl = "/it";\n      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      itUrl = getItUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      itUrl = getItUrlForEnSlug(enSlug);\n      nlUrl = getNlUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/about") {', '      itUrl = "/it/strumenti";\n      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/about") {');
c = c.replace('      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/privacy") {', '      itUrl = "/it/chi-siamo";\n      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      itUrl = "/it/privacy";\n    } else if (cleanPath === "/terms") {', '      itUrl = "/it/privacy";\n      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      itUrl = "/it/termini";\n    } else {', '      itUrl = "/it/termini";\n      nlUrl = "/nl/voorwaarden";\n    } else {');
c = c.replace('      itUrl = `/it${cleanPath}`;\n    }', '      itUrl = `/it${cleanPath}`;\n      nlUrl = `/nl${cleanPath}`;\n    }');

// 12. Labels and Hrefs
c = c.replace('const homeHref = isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";', 'const homeHref = isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";');
c = c.replace('const toolsHref = isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";', 'const toolsHref = isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";');
c = c.replace('const homeLabel = isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";', 'const homeLabel = isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";');
c = c.replace('const toolsLabel = isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";', 'const toolsLabel = isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";');
c = c.replace('const langLabel = isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";', 'const langLabel = isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";');

// 13. Dropdown condition for EN
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt ?', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl ?');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && <span', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && <span');

// 14. Dropdown Dutch item
const nlDropdown = `                <a
                  href={nlUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isNl ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇳🇱</span>
                    <span>Nederlands</span>
                  </span>
                  {isNl && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={itUrl}', nlDropdown + '\n                <a\n                  href={itUrl}');

// 15. Mobile Drawer
c = c.replace('isIt ? "Lingua / Language" :', 'isNl ? "Taal / Language" : isIt ? "Lingua / Language" :');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt\n', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl\n');
c = c.replace('grid-cols-6', 'grid-cols-4'); // 7 items fit nicely in 4 columns grid (2 rows)

const nlMobile = `                <a
                  href={nlUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isNl
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇳🇱</span>
                  <span>NL</span>
                </a>`;

c = c.replace('                <a\n                  href={itUrl}', nlMobile + '\n                <a\n                  href={itUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Updated Header.tsx with 7-way language switching!");
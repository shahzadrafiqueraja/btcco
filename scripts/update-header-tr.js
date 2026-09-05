const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports
c = c.replace(
  '  getNlUrlForPlSlug,\n',
  '  getNlUrlForPlSlug,\n  getTrUrlForEnSlug,\n  getTrUrlForEsSlug,\n  getTrUrlForDeSlug,\n  getTrUrlForFrSlug,\n  getTrUrlForPtSlug,\n  getTrUrlForItSlug,\n  getTrUrlForNlSlug,\n  getTrUrlForPlSlug,\n  getEnUrlForTrSlug,\n  getEsUrlForTrSlug,\n  getDeUrlForTrSlug,\n  getFrUrlForTrSlug,\n  getPtUrlForTrSlug,\n  getItUrlForTrSlug,\n  getNlUrlForTrSlug,\n  getPlUrlForTrSlug,\n'
);

// 2. isTr
c = c.replace('const isPl = cleanPath.startsWith("/pl");', 'const isPl = cleanPath.startsWith("/pl");\n  const isTr = cleanPath.startsWith("/tr");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isPl ? "pl" : isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";',
  'document.documentElement.lang = isTr ? "tr" : isPl ? "pl" : isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";'
);
c = c.replace('}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl]);', '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl, isTr]);');

// 4. let trUrl
c = c.replace('let plUrl = "/pl";', 'let plUrl = "/pl";\n  let trUrl = "/tr";');

// 5. Turkish routing block
const trBlock = `  if (isTr) {
    trUrl = cleanPath;

    if (cleanPath === "/tr") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
    } else if (cleanPath.startsWith("/tr/araclar/")) {
      const trSlug = cleanPath.replace("/tr/araclar/", "");
      enUrl = getEnUrlForTrSlug(trSlug);
      esUrl = getEsUrlForTrSlug(trSlug);
      deUrl = getDeUrlForTrSlug(trSlug);
      frUrl = getFrUrlForTrSlug(trSlug);
      ptUrl = getPtUrlForTrSlug(trSlug);
      itUrl = getItUrlForTrSlug(trSlug);
      nlUrl = getNlUrlForTrSlug(trSlug);
      plUrl = getPlUrlForTrSlug(trSlug);
    } else if (cleanPath === "/tr/araclar") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
    } else if (cleanPath === "/tr/hakkimizda") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
    } else if (cleanPath === "/tr/gizlilik") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
    } else if (cleanPath === "/tr/kosullar") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
    } else {
      enUrl = cleanPath.replace(/^\\/tr/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isPl) {', trBlock + 'if (isPl) {');

// 6. Add trUrl to PL block
c = c.replace('      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {', '      nlUrl = "/nl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/pl/narzedzia/")) {');
c = c.replace('      nlUrl = getNlUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {', '      nlUrl = getNlUrlForPlSlug(plSlug);\n      trUrl = getTrUrlForPlSlug(plSlug);\n    } else if (cleanPath === "/pl/narzedzia") {');
c = c.replace('      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/pl/o-nas") {', '      nlUrl = "/nl/tools";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/pl/o-nas") {');
c = c.replace('      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/pl/prywatnosc") {', '      nlUrl = "/nl/over-ons";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/pl/prywatnosc") {');
c = c.replace('      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/pl/regulamin") {', '      nlUrl = "/nl/privacy";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/pl/regulamin") {');
c = c.replace('      nlUrl = "/nl/voorwaarden";\n    } else {', '      nlUrl = "/nl/voorwaarden";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {', '      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isNl) {');

// 7. Add trUrl to NL block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/nl/tools/")) {', '      plUrl = "/pl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/nl/tools/")) {');
c = c.replace('      plUrl = getPlUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {', '      plUrl = getPlUrlForNlSlug(nlSlug);\n      trUrl = getTrUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/nl/over-ons") {', '      plUrl = "/pl/narzedzia";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/nl/over-ons") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/nl/privacy") {', '      plUrl = "/pl/o-nas";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/nl/privacy") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/nl/voorwaarden") {', '      plUrl = "/pl/prywatnosc";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/nl/voorwaarden") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {', '      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {');

// 8. Add trUrl to IT block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {', '      plUrl = "/pl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {');
c = c.replace('      plUrl = getPlUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {', '      plUrl = getPlUrlForItSlug(itSlug);\n      trUrl = getTrUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/it/chi-siamo") {', '      plUrl = "/pl/narzedzia";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/it/chi-siamo") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/it/privacy") {', '      plUrl = "/pl/o-nas";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/it/privacy") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/it/termini") {', '      plUrl = "/pl/prywatnosc";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/it/termini") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {', '      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {');

// 9. Add trUrl to PT block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {', '      plUrl = "/pl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace('      plUrl = getPlUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {', '      plUrl = getPlUrlForPtSlug(ptSlug);\n      trUrl = getTrUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/pt/sobre-nos") {', '      plUrl = "/pl/narzedzia";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/pt/privacidade") {', '      plUrl = "/pl/o-nas";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/pt/termos") {', '      plUrl = "/pl/prywatnosc";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {', '      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {');

// 10. Add trUrl to FR block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      plUrl = "/pl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      plUrl = getPlUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      plUrl = getPlUrlForFrSlug(frSlug);\n      trUrl = getTrUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/fr/a-propos") {', '      plUrl = "/pl/narzedzia";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/fr/confidentialite") {', '      plUrl = "/pl/o-nas";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/fr/conditions") {', '      plUrl = "/pl/prywatnosc";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 11. Add trUrl to DE block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      plUrl = "/pl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      plUrl = getPlUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      plUrl = getPlUrlForDeSlug(deSlug);\n      trUrl = getTrUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/de/ueber-uns") {', '      plUrl = "/pl/narzedzia";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/de/datenschutz") {', '      plUrl = "/pl/o-nas";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      plUrl = "/pl/prywatnosc";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 12. Add trUrl to ES block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      plUrl = "/pl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      plUrl = getPlUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      plUrl = getPlUrlForEsSlug(esSlug);\n      trUrl = getTrUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      plUrl = "/pl/narzedzia";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/es/privacidad") {', '      plUrl = "/pl/o-nas";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/es/terminos") {', '      plUrl = "/pl/prywatnosc";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n      trUrl = `/tr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 13. Add trUrl to EN block
c = c.replace('      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/tools/")) {', '      plUrl = "/pl";\n      trUrl = "/tr";\n    } else if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      plUrl = getPlUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      plUrl = getPlUrlForEnSlug(enSlug);\n      trUrl = getTrUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/about") {', '      plUrl = "/pl/narzedzia";\n      trUrl = "/tr/araclar";\n    } else if (cleanPath === "/about") {');
c = c.replace('      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/privacy") {', '      plUrl = "/pl/o-nas";\n      trUrl = "/tr/hakkimizda";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/terms") {', '      plUrl = "/pl/prywatnosc";\n      trUrl = "/tr/gizlilik";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      plUrl = "/pl/regulamin";\n    } else {', '      plUrl = "/pl/regulamin";\n      trUrl = "/tr/kosullar";\n    } else {');
c = c.replace('      plUrl = `/pl${cleanPath}`;\n    }', '      plUrl = `/pl${cleanPath}`;\n      trUrl = `/tr${cleanPath}`;\n    }');

// 14. Labels and Hrefs
c = c.replace('const homeHref = isPl ? "/pl" : isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";', 'const homeHref = isTr ? "/tr" : isPl ? "/pl" : isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";');
c = c.replace('const toolsHref = isPl ? "/pl/narzedzia" : isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";', 'const toolsHref = isTr ? "/tr/araclar" : isPl ? "/pl/narzedzia" : isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";');
c = c.replace('const homeLabel = isPl ? "Strona główna" : isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";', 'const homeLabel = isTr ? "Ana Sayfa" : isPl ? "Strona główna" : isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";');
c = c.replace('const toolsLabel = isPl ? "Narzędzia" : isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";', 'const toolsLabel = isTr ? "Araçlar" : isPl ? "Narzędzia" : isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";');
c = c.replace('const langLabel = isPl ? "🇵🇱 PL" : isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";', 'const langLabel = isTr ? "🇹🇷 TR" : isPl ? "🇵🇱 PL" : isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";');

// 15. Dropdown condition for EN
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl ?', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr ?');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && <span', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && <span');

// 16. Dropdown Turkish item
const trDropdown = `                <a
                  href={trUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isTr ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇹🇷</span>
                    <span>Türkçe</span>
                  </span>
                  {isTr && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={plUrl}', trDropdown + '\n                <a\n                  href={plUrl}');

// 17. Mobile Drawer
c = c.replace('isPl ? "Język / Language" :', 'isTr ? "Dil / Language" : isPl ? "Język / Language" :');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl\n', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr\n');

const trMobile = `                <a
                  href={trUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isTr
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇹🇷</span>
                  <span>TR</span>
                </a>`;

c = c.replace('                <a\n                  href={plUrl}', trMobile + '\n                <a\n                  href={plUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Updated Header.tsx with 9-way language switching!");
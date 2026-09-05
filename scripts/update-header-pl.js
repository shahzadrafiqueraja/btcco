const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports
c = c.replace(
  '  getItUrlForNlSlug,\n',
  '  getItUrlForNlSlug,\n  getPlUrlForEnSlug,\n  getPlUrlForEsSlug,\n  getPlUrlForDeSlug,\n  getPlUrlForFrSlug,\n  getPlUrlForPtSlug,\n  getPlUrlForItSlug,\n  getPlUrlForNlSlug,\n  getEnUrlForPlSlug,\n  getEsUrlForPlSlug,\n  getDeUrlForPlSlug,\n  getFrUrlForPlSlug,\n  getPtUrlForPlSlug,\n  getItUrlForPlSlug,\n  getNlUrlForPlSlug,\n'
);

// 2. isPl
c = c.replace('const isNl = cleanPath.startsWith("/nl");', 'const isNl = cleanPath.startsWith("/nl");\n  const isPl = cleanPath.startsWith("/pl");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";',
  'document.documentElement.lang = isPl ? "pl" : isNl ? "nl" : isIt ? "it" : isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";'
);
c = c.replace('}, [isDe, isEs, isFr, isPt, isIt, isNl]);', '}, [isDe, isEs, isFr, isPt, isIt, isNl, isPl]);');

// 4. let plUrl
c = c.replace('let nlUrl = "/nl";', 'let nlUrl = "/nl";\n  let plUrl = "/pl";');

// 5. Polish routing block
const plBlock = `  if (isPl) {
    plUrl = cleanPath;

    if (cleanPath === "/pl") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
    } else if (cleanPath.startsWith("/pl/narzedzia/")) {
      const plSlug = cleanPath.replace("/pl/narzedzia/", "");
      enUrl = getEnUrlForPlSlug(plSlug);
      esUrl = getEsUrlForPlSlug(plSlug);
      deUrl = getDeUrlForPlSlug(plSlug);
      frUrl = getFrUrlForPlSlug(plSlug);
      ptUrl = getPtUrlForPlSlug(plSlug);
      itUrl = getItUrlForPlSlug(plSlug);
      nlUrl = getNlUrlForPlSlug(plSlug);
    } else if (cleanPath === "/pl/narzedzia") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
    } else if (cleanPath === "/pl/o-nas") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
    } else if (cleanPath === "/pl/prywatnosc") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
    } else if (cleanPath === "/pl/regulamin") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
    } else {
      enUrl = cleanPath.replace(/^\\/pl/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isNl) {', plBlock + 'if (isNl) {');

// 6. Add plUrl to NL block
c = c.replace('      itUrl = "/it";\n    } else if (cleanPath.startsWith("/nl/tools/")) {', '      itUrl = "/it";\n      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/nl/tools/")) {');
c = c.replace('      itUrl = getItUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {', '      itUrl = getItUrlForNlSlug(nlSlug);\n      plUrl = getPlUrlForNlSlug(nlSlug);\n    } else if (cleanPath === "/nl/tools") {');
c = c.replace('      itUrl = "/it/strumenti";\n    } else if (cleanPath === "/nl/over-ons") {', '      itUrl = "/it/strumenti";\n      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/nl/over-ons") {');
c = c.replace('      itUrl = "/it/chi-siamo";\n    } else if (cleanPath === "/nl/privacy") {', '      itUrl = "/it/chi-siamo";\n      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/nl/privacy") {');
c = c.replace('      itUrl = "/it/privacy";\n    } else if (cleanPath === "/nl/voorwaarden") {', '      itUrl = "/it/privacy";\n      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/nl/voorwaarden") {');
c = c.replace('      itUrl = "/it/termini";\n    } else {', '      itUrl = "/it/termini";\n      plUrl = "/pl/regulamin";\n    } else {');
c = c.replace('      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {', '      itUrl = `/it${enUrl === "/" ? "" : enUrl}`;\n      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isIt) {');

// 7. Add plUrl to IT block
c = c.replace('      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {', '      nlUrl = "/nl";\n      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/it/strumenti/")) {');
c = c.replace('      nlUrl = getNlUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {', '      nlUrl = getNlUrlForItSlug(itSlug);\n      plUrl = getPlUrlForItSlug(itSlug);\n    } else if (cleanPath === "/it/strumenti") {');
c = c.replace('      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/it/chi-siamo") {', '      nlUrl = "/nl/tools";\n      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/it/chi-siamo") {');
c = c.replace('      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/it/privacy") {', '      nlUrl = "/nl/over-ons";\n      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/it/privacy") {');
c = c.replace('      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/it/termini") {', '      nlUrl = "/nl/privacy";\n      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/it/termini") {');
c = c.replace('      nlUrl = "/nl/voorwaarden";\n    } else {', '      nlUrl = "/nl/voorwaarden";\n      plUrl = "/pl/regulamin";\n    } else {');
c = c.replace('      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {', '      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isPt) {');

// 8. Add plUrl to PT block
c = c.replace('      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {', '      nlUrl = "/nl";\n      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/pt/ferramentas/")) {');
c = c.replace('      nlUrl = getNlUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {', '      nlUrl = getNlUrlForPtSlug(ptSlug);\n      plUrl = getPlUrlForPtSlug(ptSlug);\n    } else if (cleanPath === "/pt/ferramentas") {');
c = c.replace('      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/pt/sobre-nos") {', '      nlUrl = "/nl/tools";\n      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/pt/sobre-nos") {');
c = c.replace('      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/pt/privacidade") {', '      nlUrl = "/nl/over-ons";\n      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/pt/privacidade") {');
c = c.replace('      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/pt/termos") {', '      nlUrl = "/nl/privacy";\n      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/pt/termos") {');
c = c.replace('      nlUrl = "/nl/voorwaarden";\n    } else {', '      nlUrl = "/nl/voorwaarden";\n      plUrl = "/pl/regulamin";\n    } else {');
c = c.replace('      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {', '      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isFr) {');

// 9. Add plUrl to FR block
c = c.replace('      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      nlUrl = "/nl";\n      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      nlUrl = getNlUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      nlUrl = getNlUrlForFrSlug(frSlug);\n      plUrl = getPlUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/fr/a-propos") {', '      nlUrl = "/nl/tools";\n      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/fr/confidentialite") {', '      nlUrl = "/nl/over-ons";\n      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/fr/conditions") {', '      nlUrl = "/nl/privacy";\n      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      nlUrl = "/nl/voorwaarden";\n    } else {', '      nlUrl = "/nl/voorwaarden";\n      plUrl = "/pl/regulamin";\n    } else {');
c = c.replace('      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 10. Add plUrl to DE block
c = c.replace('      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      nlUrl = "/nl";\n      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      nlUrl = getNlUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      nlUrl = getNlUrlForDeSlug(deSlug);\n      plUrl = getPlUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/de/ueber-uns") {', '      nlUrl = "/nl/tools";\n      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/de/datenschutz") {', '      nlUrl = "/nl/over-ons";\n      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      nlUrl = "/nl/privacy";\n      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      nlUrl = "/nl/voorwaarden";\n    } else {', '      nlUrl = "/nl/voorwaarden";\n      plUrl = "/pl/regulamin";\n    } else {');
c = c.replace('      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 11. Add plUrl to ES block
c = c.replace('      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      nlUrl = "/nl";\n      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      nlUrl = getNlUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      nlUrl = getNlUrlForEsSlug(esSlug);\n      plUrl = getPlUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      nlUrl = "/nl/tools";\n      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/es/privacidad") {', '      nlUrl = "/nl/over-ons";\n      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/es/terminos") {', '      nlUrl = "/nl/privacy";\n      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      nlUrl = "/nl/voorwaarden";\n    } else {', '      nlUrl = "/nl/voorwaarden";\n      plUrl = "/pl/regulamin";\n    } else {');
c = c.replace('      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      nlUrl = `/nl${enUrl === "/" ? "" : enUrl}`;\n      plUrl = `/pl${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 12. Add plUrl to EN block
c = c.replace('      nlUrl = "/nl";\n    } else if (cleanPath.startsWith("/tools/")) {', '      nlUrl = "/nl";\n      plUrl = "/pl";\n    } else if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      nlUrl = getNlUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      nlUrl = getNlUrlForEnSlug(enSlug);\n      plUrl = getPlUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      nlUrl = "/nl/tools";\n    } else if (cleanPath === "/about") {', '      nlUrl = "/nl/tools";\n      plUrl = "/pl/narzedzia";\n    } else if (cleanPath === "/about") {');
c = c.replace('      nlUrl = "/nl/over-ons";\n    } else if (cleanPath === "/privacy") {', '      nlUrl = "/nl/over-ons";\n      plUrl = "/pl/o-nas";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      nlUrl = "/nl/privacy";\n    } else if (cleanPath === "/terms") {', '      nlUrl = "/nl/privacy";\n      plUrl = "/pl/prywatnosc";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      nlUrl = "/nl/voorwaarden";\n    } else {', '      nlUrl = "/nl/voorwaarden";\n      plUrl = "/pl/regulamin";\n    } else {');
c = c.replace('      nlUrl = `/nl${cleanPath}`;\n    }', '      nlUrl = `/nl${cleanPath}`;\n      plUrl = `/pl${cleanPath}`;\n    }');

// 13. Labels and Hrefs
c = c.replace('const homeHref = isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";', 'const homeHref = isPl ? "/pl" : isNl ? "/nl" : isIt ? "/it" : isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";');
c = c.replace('const toolsHref = isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";', 'const toolsHref = isPl ? "/pl/narzedzia" : isNl ? "/nl/tools" : isIt ? "/it/strumenti" : isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";');
c = c.replace('const homeLabel = isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";', 'const homeLabel = isPl ? "Strona główna" : isNl ? "Home" : isIt ? "Home" : isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";');
c = c.replace('const toolsLabel = isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";', 'const toolsLabel = isPl ? "Narzędzia" : isNl ? "Tools" : isIt ? "Strumenti" : isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";');
c = c.replace('const langLabel = isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";', 'const langLabel = isPl ? "🇵🇱 PL" : isNl ? "🇳🇱 NL" : isIt ? "🇮🇹 IT" : isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";');

// 14. Dropdown condition for EN
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl ?', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl ?');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && <span', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && <span');

// 15. Dropdown Polish item
const plDropdown = `                <a
                  href={plUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isPl ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇵🇱</span>
                    <span>Polski</span>
                  </span>
                  {isPl && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={nlUrl}', plDropdown + '\n                <a\n                  href={nlUrl}');

// 16. Mobile Drawer
c = c.replace('isNl ? "Taal / Language" :', 'isPl ? "Język / Language" : isNl ? "Taal / Language" :');
c = c.replace('!isEs && !isDe && !isFr && !isPt && !isIt && !isNl\n', '!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl\n');

const plMobile = `                <a
                  href={plUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isPl
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇵🇱</span>
                  <span>PL</span>
                </a>`;

c = c.replace('                <a\n                  href={nlUrl}', plMobile + '\n                <a\n                  href={nlUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Updated Header.tsx with 8-way language switching!");
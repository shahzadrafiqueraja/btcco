const fs = require("fs");

let c = fs.readFileSync("src/components/Header.tsx", "utf-8");

// 1. Imports
c = c.replace(
  '  getDeUrlForFrSlug,\n',
  '  getDeUrlForFrSlug,\n  getPtUrlForEnSlug,\n  getPtUrlForEsSlug,\n  getPtUrlForDeSlug,\n  getPtUrlForFrSlug,\n  getEnUrlForPtSlug,\n  getEsUrlForPtSlug,\n  getDeUrlForPtSlug,\n  getFrUrlForPtSlug,\n'
);

// 2. isPt
c = c.replace('const isFr = cleanPath.startsWith("/fr");', 'const isFr = cleanPath.startsWith("/fr");\n  const isPt = cleanPath.startsWith("/pt");');

// 3. Lang sync
c = c.replace(
  'document.documentElement.lang = isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";',
  'document.documentElement.lang = isPt ? "pt" : isFr ? "fr" : isDe ? "de" : isEs ? "es" : "en";'
);
c = c.replace('}, [isDe, isEs, isFr]);', '}, [isDe, isEs, isFr, isPt]);');

// 4. let ptUrl
c = c.replace('let frUrl = "/fr";', 'let frUrl = "/fr";\n  let ptUrl = "/pt";');

// 5. Portuguese routing block
const ptBlock = `  if (isPt) {
    ptUrl = cleanPath;

    if (cleanPath === "/pt") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
    } else if (cleanPath.startsWith("/pt/ferramentas/")) {
      const ptSlug = cleanPath.replace("/pt/ferramentas/", "");
      enUrl = getEnUrlForPtSlug(ptSlug);
      esUrl = getEsUrlForPtSlug(ptSlug);
      deUrl = getDeUrlForPtSlug(ptSlug);
      frUrl = getFrUrlForPtSlug(ptSlug);
    } else if (cleanPath === "/pt/ferramentas") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
    } else if (cleanPath === "/pt/sobre-nos") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
    } else if (cleanPath === "/pt/privacidade") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
    } else if (cleanPath === "/pt/termos") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
    } else {
      enUrl = cleanPath.replace(/^\\/pt/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
    }
  } else `;

c = c.replace('  if (isFr) {', ptBlock + 'if (isFr) {');

// 6. Add ptUrl to FR block
c = c.replace('      deUrl = "/de";\n    } else if (cleanPath.startsWith("/fr/outils/")) {', '      deUrl = "/de";\n      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/fr/outils/")) {');
c = c.replace('      deUrl = getDeUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {', '      deUrl = getDeUrlForFrSlug(frSlug);\n      ptUrl = getPtUrlForFrSlug(frSlug);\n    } else if (cleanPath === "/fr/outils") {');
c = c.replace('      deUrl = "/de/werkzeuge";\n    } else if (cleanPath === "/fr/a-propos") {', '      deUrl = "/de/werkzeuge";\n      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/fr/a-propos") {');
c = c.replace('      deUrl = "/de/ueber-uns";\n    } else if (cleanPath === "/fr/confidentialite") {', '      deUrl = "/de/ueber-uns";\n      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/fr/confidentialite") {');
c = c.replace('      deUrl = "/de/datenschutz";\n    } else if (cleanPath === "/fr/conditions") {', '      deUrl = "/de/datenschutz";\n      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/fr/conditions") {');
c = c.replace('      deUrl = "/de/nutzungsbedingungen";\n    } else {', '      deUrl = "/de/nutzungsbedingungen";\n      ptUrl = "/pt/termos";\n    } else {');
c = c.replace('      deUrl = `/de${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {', '      deUrl = `/de${enUrl === "/" ? "" : enUrl}`;\n      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isDe) {');

// 7. Add ptUrl to DE block
c = c.replace('      frUrl = "/fr";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {', '      frUrl = "/fr";\n      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/de/werkzeuge/")) {');
c = c.replace('      frUrl = getFrUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {', '      frUrl = getFrUrlForDeSlug(deSlug);\n      ptUrl = getPtUrlForDeSlug(deSlug);\n    } else if (cleanPath === "/de/werkzeuge") {');
c = c.replace('      frUrl = "/fr/outils";\n    } else if (cleanPath === "/de/ueber-uns") {', '      frUrl = "/fr/outils";\n      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/de/ueber-uns") {');
c = c.replace('      frUrl = "/fr/a-propos";\n    } else if (cleanPath === "/de/datenschutz") {', '      frUrl = "/fr/a-propos";\n      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/de/datenschutz") {');
c = c.replace('      frUrl = "/fr/confidentialite";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {', '      frUrl = "/fr/confidentialite";\n      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/de/nutzungsbedingungen") {');
c = c.replace('      frUrl = "/fr/conditions";\n    } else {', '      frUrl = "/fr/conditions";\n      ptUrl = "/pt/termos";\n    } else {');
c = c.replace('      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {', '      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;\n      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else if (isEs) {');

// 8. Add ptUrl to ES block
c = c.replace('      frUrl = "/fr";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {', '      frUrl = "/fr";\n      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/es/herramientas/")) {');
c = c.replace('      frUrl = getFrUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {', '      frUrl = getFrUrlForEsSlug(esSlug);\n      ptUrl = getPtUrlForEsSlug(esSlug);\n    } else if (cleanPath === "/es/herramientas") {');
c = c.replace('      frUrl = "/fr/outils";\n    } else if (cleanPath === "/es/sobre-nosotros") {', '      frUrl = "/fr/outils";\n      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/es/sobre-nosotros") {');
c = c.replace('      frUrl = "/fr/a-propos";\n    } else if (cleanPath === "/es/privacidad") {', '      frUrl = "/fr/a-propos";\n      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/es/privacidad") {');
c = c.replace('      frUrl = "/fr/confidentialite";\n    } else if (cleanPath === "/es/terminos") {', '      frUrl = "/fr/confidentialite";\n      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/es/terminos") {');
c = c.replace('      frUrl = "/fr/conditions";\n    } else {', '      frUrl = "/fr/conditions";\n      ptUrl = "/pt/termos";\n    } else {');
c = c.replace('      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {', '      frUrl = `/fr${enUrl === "/" ? "" : enUrl}`;\n      ptUrl = `/pt${enUrl === "/" ? "" : enUrl}`;\n    }\n  } else {');

// 9. Add ptUrl to EN block
c = c.replace('      frUrl = "/fr";\n    } else if (cleanPath.startsWith("/tools/")) {', '      frUrl = "/fr";\n      ptUrl = "/pt";\n    } else if (cleanPath.startsWith("/tools/")) {');
c = c.replace('      frUrl = getFrUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {', '      frUrl = getFrUrlForEnSlug(enSlug);\n      ptUrl = getPtUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {');
c = c.replace('      frUrl = "/fr/outils";\n    } else if (cleanPath === "/about") {', '      frUrl = "/fr/outils";\n      ptUrl = "/pt/ferramentas";\n    } else if (cleanPath === "/about") {');
c = c.replace('      frUrl = "/fr/a-propos";\n    } else if (cleanPath === "/privacy") {', '      frUrl = "/fr/a-propos";\n      ptUrl = "/pt/sobre-nos";\n    } else if (cleanPath === "/privacy") {');
c = c.replace('      frUrl = "/fr/confidentialite";\n    } else if (cleanPath === "/terms") {', '      frUrl = "/fr/confidentialite";\n      ptUrl = "/pt/privacidade";\n    } else if (cleanPath === "/terms") {');
c = c.replace('      frUrl = "/fr/conditions";\n    } else {', '      frUrl = "/fr/conditions";\n      ptUrl = "/pt/termos";\n    } else {');
c = c.replace('      frUrl = `/fr${cleanPath}`;\n    }', '      frUrl = `/fr${cleanPath}`;\n      ptUrl = `/pt${cleanPath}`;\n    }');

// 10. Labels and Hrefs
c = c.replace('const homeHref = isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";', 'const homeHref = isPt ? "/pt" : isFr ? "/fr" : isDe ? "/de" : isEs ? "/es" : "/";');
c = c.replace('const toolsHref = isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";', 'const toolsHref = isPt ? "/pt/ferramentas" : isFr ? "/fr/outils" : isDe ? "/de/werkzeuge" : isEs ? "/es/herramientas" : "/tools";');
c = c.replace('const homeLabel = isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";', 'const homeLabel = isPt ? "Início" : isFr ? "Accueil" : isDe ? "Startseite" : isEs ? "Inicio" : "Home";');
c = c.replace('const toolsLabel = isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";', 'const toolsLabel = isPt ? "Ferramentas" : isFr ? "Outils" : isDe ? "Werkzeuge" : isEs ? "Herramientas" : "Tools";');
c = c.replace('const langLabel = isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";', 'const langLabel = isPt ? "🇧🇷 PT" : isFr ? "🇫🇷 FR" : isDe ? "🇩🇪 DE" : isEs ? "🇪🇸 ES" : "🇺🇸 EN";');

// 11. Dropdown condition for EN
c = c.replace('!isEs && !isDe && !isFr ?', '!isEs && !isDe && !isFr && !isPt ?');
c = c.replace('!isEs && !isDe && !isFr && <span', '!isEs && !isDe && !isFr && !isPt && <span');

// 12. Dropdown Portuguese item
const ptDropdown = `                <a
                  href={ptUrl}
                  onClick={() => setLangOpen(false)}
                  className={\`flex items-center justify-between px-3 py-2 text-xs transition-colors hover:bg-[var(--background)] \${
                    isPt ? "text-[var(--accent)] font-bold bg-[var(--background)]/50" : "text-[var(--foreground)]"
                  }\`}
                >
                  <span className="flex items-center gap-2">
                    <span>🇧🇷</span>
                    <span>Português</span>
                  </span>
                  {isPt && <span className="text-[var(--accent)]">✓</span>}
                </a>`;

c = c.replace('                <a\n                  href={frUrl}', ptDropdown + '\n                <a\n                  href={frUrl}');

// 13. Mobile Drawer
c = c.replace('isFr ? "Langue / Language" :', 'isPt ? "Idioma / Language" : isFr ? "Langue / Language" :');
c = c.replace('!isEs && !isDe && !isFr\n', '!isEs && !isDe && !isFr && !isPt\n');
c = c.replace('grid-cols-4', 'grid-cols-5');

const ptMobile = `                <a
                  href={ptUrl}
                  onClick={() => setMobileOpen(false)}
                  className={\`flex items-center justify-center gap-1 py-2 px-1 rounded-lg border text-xs font-semibold \${
                    isPt
                      ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)]"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--foreground)]"
                  }\`}
                >
                  <span>🇧🇷</span>
                  <span>PT</span>
                </a>`;

c = c.replace('                <a\n                  href={frUrl}', ptMobile + '\n                <a\n                  href={frUrl}');

fs.writeFileSync("src/components/Header.tsx", c, "utf-8");
console.log("Updated Header.tsx with 5-way language switching!");
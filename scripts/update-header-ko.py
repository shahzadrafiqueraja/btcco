import os
import re

with open('src/components/Header.tsx', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Imports from slug-map
ko_imports = '''  getKoUrlForEnSlug,
  getKoUrlForEsSlug,
  getKoUrlForDeSlug,
  getKoUrlForFrSlug,
  getKoUrlForPtSlug,
  getKoUrlForItSlug,
  getKoUrlForNlSlug,
  getKoUrlForPlSlug,
  getKoUrlForTrSlug,
  getKoUrlForSvSlug,
  getKoUrlForRoSlug,
  getKoUrlForIdSlug,
  getKoUrlForRuSlug,
  getKoUrlForUkSlug,
  getKoUrlForViSlug,
  getKoUrlForJaSlug,
  getEnUrlForKoSlug,
  getEsUrlForKoSlug,
  getDeUrlForKoSlug,
  getFrUrlForKoSlug,
  getPtUrlForKoSlug,
  getItUrlForKoSlug,
  getNlUrlForKoSlug,
  getPlUrlForKoSlug,
  getTrUrlForKoSlug,
  getSvUrlForKoSlug,
  getRoUrlForKoSlug,
  getIdUrlForKoSlug,
  getRuUrlForKoSlug,
  getUkUrlForKoSlug,
  getViUrlForKoSlug,
  getJaUrlForKoSlug,
'''
code = code.replace('  getUkUrlForJaSlug,\n  getViUrlForJaSlug,\n', '  getUkUrlForJaSlug,\n  getViUrlForJaSlug,\n' + ko_imports)

# 2. isKo detection
code = code.replace('const isJa = cleanPath.startsWith("/ja");', 'const isJa = cleanPath.startsWith("/ja");\n  const isKo = cleanPath.startsWith("/ko");')

# 3. Document lang sync & useEffect deps
code = code.replace('document.documentElement.lang = isJa ? "ja"', 'document.documentElement.lang = isKo ? "ko" : isJa ? "ja"')
code = code.replace(', isVi, isJa]);', ', isVi, isJa, isKo]);')

# 4. let koUrl = "/ko";
code = code.replace('let jaUrl = "/ja";', 'let jaUrl = "/ja";\n  let koUrl = "/ko";')

# 5. Prepend if (isKo) { ... } before if (isJa) {
ko_block = '''  if (isKo) {
    koUrl = cleanPath;

    if (cleanPath === "/ko") {
      enUrl = "/";
      esUrl = "/es";
      deUrl = "/de";
      frUrl = "/fr";
      ptUrl = "/pt";
      itUrl = "/it";
      nlUrl = "/nl";
      plUrl = "/pl";
      trUrl = "/tr";
      svUrl = "/sv";
      roUrl = "/ro";
      idUrl = "/id";
      ruUrl = "/ru";
      ukUrl = "/uk";
      viUrl = "/vi";
      jaUrl = "/ja";
    } else if (cleanPath.startsWith("/ko/dogu/")) {
      const koSlug = cleanPath.replace("/ko/dogu/", "");
      enUrl = getEnUrlForKoSlug(koSlug);
      esUrl = getEsUrlForKoSlug(koSlug);
      deUrl = getDeUrlForKoSlug(koSlug);
      frUrl = getFrUrlForKoSlug(koSlug);
      ptUrl = getPtUrlForKoSlug(koSlug);
      itUrl = getItUrlForKoSlug(koSlug);
      nlUrl = getNlUrlForKoSlug(koSlug);
      plUrl = getPlUrlForKoSlug(koSlug);
      trUrl = getTrUrlForKoSlug(koSlug);
      svUrl = getSvUrlForKoSlug(koSlug);
      roUrl = getRoUrlForKoSlug(koSlug);
      idUrl = getIdUrlForKoSlug(koSlug);
      ruUrl = getRuUrlForKoSlug(koSlug);
      ukUrl = getUkUrlForKoSlug(koSlug);
      viUrl = getViUrlForKoSlug(koSlug);
      jaUrl = getJaUrlForKoSlug(koSlug);
    } else if (cleanPath === "/ko/dogu") {
      enUrl = "/tools";
      esUrl = "/es/herramientas";
      deUrl = "/de/werkzeuge";
      frUrl = "/fr/outils";
      ptUrl = "/pt/ferramentas";
      itUrl = "/it/strumenti";
      nlUrl = "/nl/tools";
      plUrl = "/pl/narzedzia";
      trUrl = "/tr/araclar";
      svUrl = "/sv/verktyg";
      roUrl = "/ro/instrumente";
      idUrl = "/id/alat";
      ruUrl = "/ru/instrumenty";
      ukUrl = "/uk/instrumenty";
      viUrl = "/vi/cong-cu";
      jaUrl = "/ja/tsuru";
    } else if (cleanPath === "/ko/hoesa-sogae") {
      enUrl = "/about";
      esUrl = "/es/sobre-nosotros";
      deUrl = "/de/ueber-uns";
      frUrl = "/fr/a-propos";
      ptUrl = "/pt/sobre-nos";
      itUrl = "/it/chi-siamo";
      nlUrl = "/nl/over-ons";
      plUrl = "/pl/o-nas";
      trUrl = "/tr/hakkimizda";
      svUrl = "/sv/om-oss";
      roUrl = "/ro/despre-noi";
      idUrl = "/id/tentang-kami";
      ruUrl = "/ru/o-nas";
      ukUrl = "/uk/pro-nas";
      viUrl = "/vi/ve-chung-toi";
      jaUrl = "/ja/watashitachi-ni-tsuite";
    } else if (cleanPath === "/ko/gaein-jeongbo-cheori-bangchim") {
      enUrl = "/privacy";
      esUrl = "/es/privacidad";
      deUrl = "/de/datenschutz";
      frUrl = "/fr/confidentialite";
      ptUrl = "/pt/privacidade";
      itUrl = "/it/privacy";
      nlUrl = "/nl/privacy";
      plUrl = "/pl/prywatnosc";
      trUrl = "/tr/gizlilik";
      svUrl = "/sv/integritetspolicy";
      roUrl = "/ro/politica-de-confidentialitate";
      idUrl = "/id/kebijakan-privasi";
      ruUrl = "/ru/politika-konfidencialnosti";
      ukUrl = "/uk/polityka-konfidentsiinosti";
      viUrl = "/vi/chinh-sach-bao-mat";
      jaUrl = "/ja/puraibasi-porisi";
    } else if (cleanPath === "/ko/iyong-yakgwan") {
      enUrl = "/terms";
      esUrl = "/es/terminos";
      deUrl = "/de/nutzungsbedingungen";
      frUrl = "/fr/conditions";
      ptUrl = "/pt/termos";
      itUrl = "/it/termini";
      nlUrl = "/nl/voorwaarden";
      plUrl = "/pl/regulamin";
      trUrl = "/tr/kosullar";
      svUrl = "/sv/anvandarvillkor";
      roUrl = "/ro/termeni-si-conditii";
      idUrl = "/id/syarat-ketentuan";
      ruUrl = "/ru/usloviya-ispolzovaniya";
      ukUrl = "/uk/umovy-vykorystannya";
      viUrl = "/vi/dieu-khoan-su-dung";
      jaUrl = "/ja/riyou-kiyaku";
    } else {
      enUrl = cleanPath.replace(/^\/ko/, "") || "/";
      esUrl = "/es" + (enUrl === "/" ? "" : enUrl);
      deUrl = "/de" + (enUrl === "/" ? "" : enUrl);
      frUrl = "/fr" + (enUrl === "/" ? "" : enUrl);
      ptUrl = "/pt" + (enUrl === "/" ? "" : enUrl);
      itUrl = "/it" + (enUrl === "/" ? "" : enUrl);
      nlUrl = "/nl" + (enUrl === "/" ? "" : enUrl);
      plUrl = "/pl" + (enUrl === "/" ? "" : enUrl);
      trUrl = "/tr" + (enUrl === "/" ? "" : enUrl);
      svUrl = "/sv" + (enUrl === "/" ? "" : enUrl);
      roUrl = "/ro" + (enUrl === "/" ? "" : enUrl);
      idUrl = "/id" + (enUrl === "/" ? "" : enUrl);
      ruUrl = "/ru" + (enUrl === "/" ? "" : enUrl);
      ukUrl = "/uk" + (enUrl === "/" ? "" : enUrl);
      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);
      jaUrl = "/ja" + (enUrl === "/" ? "" : enUrl);
    }
  } else '''

code = code.replace('  if (isJa) {', ko_block + 'if (isJa) {')

# 6. Add koUrl to isJa block
code = code.replace('      viUrl = "/vi";\n    } else if (cleanPath.startsWith("/ja/tsuru/")) {', '      viUrl = "/vi";\n      koUrl = "/ko";\n    } else if (cleanPath.startsWith("/ja/tsuru/")) {')
code = code.replace('      viUrl = getViUrlForJaSlug(jaSlug);\n    } else if (cleanPath === "/ja/tsuru") {', '      viUrl = getViUrlForJaSlug(jaSlug);\n      koUrl = getKoUrlForJaSlug(jaSlug);\n    } else if (cleanPath === "/ja/tsuru") {')
code = code.replace('      viUrl = "/vi/cong-cu";\n    } else if (cleanPath === "/ja/watashitachi-ni-tsuite") {', '      viUrl = "/vi/cong-cu";\n      koUrl = "/ko/dogu";\n    } else if (cleanPath === "/ja/watashitachi-ni-tsuite") {')
code = code.replace('      viUrl = "/vi/ve-chung-toi";\n    } else if (cleanPath === "/ja/puraibasi-porisi") {', '      viUrl = "/vi/ve-chung-toi";\n      koUrl = "/ko/hoesa-sogae";\n    } else if (cleanPath === "/ja/puraibasi-porisi") {')
code = code.replace('      viUrl = "/vi/chinh-sach-bao-mat";\n    } else if (cleanPath === "/ja/riyou-kiyaku") {', '      viUrl = "/vi/chinh-sach-bao-mat";\n      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n    } else if (cleanPath === "/ja/riyou-kiyaku") {')
code = code.replace('      viUrl = "/vi/dieu-khoan-su-dung";\n    } else {', '      viUrl = "/vi/dieu-khoan-su-dung";\n      koUrl = "/ko/iyong-yakgwan";\n    } else {')
code = code.replace('      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isVi) {', '      viUrl = "/vi" + (enUrl === "/" ? "" : enUrl);\n      koUrl = "/ko" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isVi) {')

# 7. Add koUrl to other languages
langs = [
    ('Vi', 'vi', 'cong-cu', 've-chung-toi', 'chinh-sach-bao-mat', 'dieu-khoan-su-dung'),
    ('Uk', 'uk', 'instrumenty', 'pro-nas', 'polityka-konfidentsiinosti', 'umovy-vykorystannya'),
    ('Ru', 'ru', 'instrumenty', 'o-nas', 'politika-konfidencialnosti', 'usloviya-ispolzovaniya'),
    ('Id', 'id', 'alat', 'tentang-kami', 'kebijakan-privasi', 'syarat-ketentuan'),
    ('Ro', 'ro', 'instrumente', 'despre-noi', 'politica-de-confidentialitate', 'termeni-si-conditii'),
    ('Sv', 'sv', 'verktyg', 'om-oss', 'integritetspolicy', 'anvandarvillkor'),
    ('Tr', 'tr', 'araclar', 'hakkimizda', 'gizlilik', 'kosullar'),
    ('Pl', 'pl', 'narzedzia', 'o-nas', 'prywatnosc', 'regulamin'),
    ('Nl', 'nl', 'tools', 'over-ons', 'privacy', 'voorwaarden'),
    ('It', 'it', 'strumenti', 'chi-siamo', 'privacy', 'termini'),
    ('Pt', 'pt', 'ferramentas', 'sobre-nos', 'privacidade', 'termos'),
    ('Fr', 'fr', 'outils', 'a-propos', 'confidentialite', 'conditions'),
    ('De', 'de', 'werkzeuge', 'ueber-uns', 'datenschutz', 'nutzungsbedingungen'),
    ('Es', 'es', 'herramientas', 'sobre-nosotros', 'privacidad', 'terminos'),
]

for Name, code_prefix, tools_seg, about_seg, priv_seg, terms_seg in langs:
    slug_var = code_prefix + 'Slug'
    # 1. root
    code = code.replace(
        f'      jaUrl = "/ja";\n    }} else if (cleanPath.startsWith("/{code_prefix}/{tools_seg}/")) {{',
        f'      jaUrl = "/ja";\n      koUrl = "/ko";\n    }} else if (cleanPath.startsWith("/{code_prefix}/{tools_seg}/")) {{'
    )
    # 2. tool
    code = code.replace(
        f'      jaUrl = getJaUrlFor{Name}Slug({slug_var});\n    }} else if (cleanPath === "/{code_prefix}/{tools_seg}") {{',
        f'      jaUrl = getJaUrlFor{Name}Slug({slug_var});\n      koUrl = getKoUrlFor{Name}Slug({slug_var});\n    }} else if (cleanPath === "/{code_prefix}/{tools_seg}") {{'
    )
    # 3. tools catalog
    code = code.replace(
        f'      jaUrl = "/ja/tsuru";\n    }} else if (cleanPath === "/{code_prefix}/{about_seg}") {{',
        f'      jaUrl = "/ja/tsuru";\n      koUrl = "/ko/dogu";\n    }} else if (cleanPath === "/{code_prefix}/{about_seg}") {{'
    )
    # 4. about
    code = code.replace(
        f'      jaUrl = "/ja/watashitachi-ni-tsuite";\n    }} else if (cleanPath === "/{code_prefix}/{priv_seg}") {{',
        f'      jaUrl = "/ja/watashitachi-ni-tsuite";\n      koUrl = "/ko/hoesa-sogae";\n    }} else if (cleanPath === "/{code_prefix}/{priv_seg}") {{'
    )
    # 5. privacy
    code = code.replace(
        f'      jaUrl = "/ja/puraibasi-porisi";\n    }} else if (cleanPath === "/{code_prefix}/{terms_seg}") {{',
        f'      jaUrl = "/ja/puraibasi-porisi";\n      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n    }} else if (cleanPath === "/{code_prefix}/{terms_seg}") {{'
    )
    # 6. terms
    code = code.replace(
        f'      jaUrl = "/ja/riyou-kiyaku";\n    }} else {{',
        f'      jaUrl = "/ja/riyou-kiyaku";\n      koUrl = "/ko/iyong-yakgwan";\n    }} else {{'
    )
    # 7. fallback
    code = code.replace(
        f'      jaUrl = `/ja${{enUrl === "/" ? "" : enUrl}}`;\n    }}',
        f'      jaUrl = `/ja${{enUrl === "/" ? "" : enUrl}}`;\n      koUrl = `/ko${{enUrl === "/" ? "" : enUrl}}`;\n    }}'
    )

# English block
code = code.replace(
    '      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/tools/")) {',
    '      jaUrl = "/ja";\n      koUrl = "/ko";\n    } else if (cleanPath.startsWith("/tools/")) {'
)
code = code.replace(
    '      jaUrl = getJaUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {',
    '      jaUrl = getJaUrlForEnSlug(enSlug);\n      koUrl = getKoUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {'
)
code = code.replace(
    '      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/about") {',
    '      jaUrl = "/ja/tsuru";\n      koUrl = "/ko/dogu";\n    } else if (cleanPath === "/about") {'
)
code = code.replace(
    '      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/privacy") {',
    '      jaUrl = "/ja/watashitachi-ni-tsuite";\n      koUrl = "/ko/hoesa-sogae";\n    } else if (cleanPath === "/privacy") {'
)
code = code.replace(
    '      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/terms") {',
    '      jaUrl = "/ja/puraibasi-porisi";\n      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n    } else if (cleanPath === "/terms") {'
)
code = code.replace(
    '      jaUrl = "/ja/riyou-kiyaku";\n    } else {',
    '      jaUrl = "/ja/riyou-kiyaku";\n      koUrl = "/ko/iyong-yakgwan";\n    } else {'
)
code = code.replace(
    '      jaUrl = `/ja${cleanPath === "/" ? "" : cleanPath}`;\n    }',
    '      jaUrl = `/ja${cleanPath === "/" ? "" : cleanPath}`;\n      koUrl = `/ko${cleanPath === "/" ? "" : cleanPath}`;\n    }'
)

# 8. Labels
code = code.replace('const homeHref = isJa ? "/ja" :', 'const homeHref = isKo ? "/ko" : isJa ? "/ja" :')
code = code.replace('const toolsHref = isJa ? "/ja/tsuru" :', 'const toolsHref = isKo ? "/ko/dogu" : isJa ? "/ja/tsuru" :')
code = code.replace('const homeLabel = isJa ? "ホーム" :', 'const homeLabel = isKo ? "홈" : isJa ? "ホーム" :')
code = code.replace('const toolsLabel = isJa ? "ツール" :', 'const toolsLabel = isKo ? "도구 목록" : isJa ? "ツール" :')
code = code.replace('const langLabel = isJa ? "🇯🇵 JA" :', 'const langLabel = isKo ? "🇰🇷 KO" : isJa ? "🇯🇵 JA" :')

# 9. ALL_LANGUAGES in both places
code = re.sub(r'(!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv && !isRo && !isId && !isRu && !isUk && !isVi && !isJa)', r'\1 && !isKo', code)

ko_entry = '    { code: "ko", label: "KO", name: "한국어", flag: "🇰🇷", url: koUrl, active: isKo },\n  ];'
code = code.replace(
    '    { code: "ja", label: "JA", name: "日本語", flag: "🇯🇵", url: jaUrl, active: isJa },\n  ];',
    '    { code: "ja", label: "JA", name: "日本語", flag: "🇯🇵", url: jaUrl, active: isJa },\n' + ko_entry
)

with open('src/components/Header.tsx', 'w', encoding='utf-8') as f:
    f.write(code)

print('Header.tsx updated successfully for Korean!')
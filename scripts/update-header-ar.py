import os
import re

with open('src/components/Header.tsx', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Imports from slug-map
ar_imports = '''  getArUrlForEnSlug,
  getArUrlForEsSlug,
  getArUrlForDeSlug,
  getArUrlForFrSlug,
  getArUrlForPtSlug,
  getArUrlForItSlug,
  getArUrlForNlSlug,
  getArUrlForPlSlug,
  getArUrlForTrSlug,
  getArUrlForSvSlug,
  getArUrlForRoSlug,
  getArUrlForIdSlug,
  getArUrlForRuSlug,
  getArUrlForUkSlug,
  getArUrlForViSlug,
  getArUrlForJaSlug,
  getArUrlForKoSlug,
  getArUrlForZhSlug,
  getEnUrlForArSlug,
  getEsUrlForArSlug,
  getDeUrlForArSlug,
  getFrUrlForArSlug,
  getPtUrlForArSlug,
  getItUrlForArSlug,
  getNlUrlForArSlug,
  getPlUrlForArSlug,
  getTrUrlForArSlug,
  getSvUrlForArSlug,
  getRoUrlForArSlug,
  getIdUrlForArSlug,
  getRuUrlForArSlug,
  getUkUrlForArSlug,
  getViUrlForArSlug,
  getJaUrlForArSlug,
  getKoUrlForArSlug,
  getZhUrlForArSlug,
'''
code = code.replace('  getJaUrlForZhSlug,\n  getKoUrlForZhSlug,\n', '  getJaUrlForZhSlug,\n  getKoUrlForZhSlug,\n' + ar_imports)

# 2. isAr detection
code = code.replace('const isZh = cleanPath.startsWith("/zh");', 'const isZh = cleanPath.startsWith("/zh");\n  const isAr = cleanPath.startsWith("/ar");')

# 3. Document lang & dir sync & useEffect deps
code = code.replace('document.documentElement.lang = isZh ? "zh"', 'document.documentElement.lang = isAr ? "ar" : isZh ? "zh"')
code = code.replace(
    'document.documentElement.lang = isAr ? "ar" : isZh ? "zh"',
    'document.documentElement.lang = isAr ? "ar" : isZh ? "zh";\n      document.documentElement.dir = isAr ? "rtl" : "ltr"'
)
code = code.replace(', isKo, isZh]);', ', isKo, isZh, isAr]);')

# 4. let arUrl = "/ar";
code = code.replace('let zhUrl = "/zh";', 'let zhUrl = "/zh";\n  let arUrl = "/ar";')

# 5. Prepend if (isAr) { ... } before if (isZh) {
ar_block = '''  if (isAr) {
    arUrl = cleanPath;

    if (cleanPath === "/ar") {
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
      koUrl = "/ko";
      zhUrl = "/zh";
    } else if (cleanPath.startsWith("/ar/adawat/")) {
      const arSlug = cleanPath.replace("/ar/adawat/", "");
      enUrl = getEnUrlForArSlug(arSlug);
      esUrl = getEsUrlForArSlug(arSlug);
      deUrl = getDeUrlForArSlug(arSlug);
      frUrl = getFrUrlForArSlug(arSlug);
      ptUrl = getPtUrlForArSlug(arSlug);
      itUrl = getItUrlForArSlug(arSlug);
      nlUrl = getNlUrlForArSlug(arSlug);
      plUrl = getPlUrlForArSlug(arSlug);
      trUrl = getTrUrlForArSlug(arSlug);
      svUrl = getSvUrlForArSlug(arSlug);
      roUrl = getRoUrlForArSlug(arSlug);
      idUrl = getIdUrlForArSlug(arSlug);
      ruUrl = getRuUrlForArSlug(arSlug);
      ukUrl = getUkUrlForArSlug(arSlug);
      viUrl = getViUrlForArSlug(arSlug);
      jaUrl = getJaUrlForArSlug(arSlug);
      koUrl = getKoUrlForArSlug(arSlug);
      zhUrl = getZhUrlForArSlug(arSlug);
    } else if (cleanPath === "/ar/adawat") {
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
      koUrl = "/ko/dogu";
      zhUrl = "/zh/gongju";
    } else if (cleanPath === "/ar/man-nahnu") {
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
      koUrl = "/ko/hoesa-sogae";
      zhUrl = "/zh/guanyu-women";
    } else if (cleanPath === "/ar/siyasat-al-khususiyah") {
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
      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";
      zhUrl = "/zh/yinsi-zhengce";
    } else if (cleanPath === "/ar/shurut-al-khidmah") {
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
      koUrl = "/ko/iyong-yakgwan";
      zhUrl = "/zh/fuwu-tiaokuan";
    } else {
      enUrl = cleanPath.replace(/^\\/ar/, "") || "/";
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
      koUrl = "/ko" + (enUrl === "/" ? "" : enUrl);
      zhUrl = "/zh" + (enUrl === "/" ? "" : enUrl);
    }
  } else '''

code = code.replace('  if (isZh) {', ar_block + 'if (isZh) {')

# 6. Add arUrl to isZh block
code = code.replace('      koUrl = "/ko";\n    } else if (cleanPath.startsWith("/zh/gongju/")) {', '      koUrl = "/ko";\n      arUrl = "/ar";\n    } else if (cleanPath.startsWith("/zh/gongju/")) {')
code = code.replace('      koUrl = getKoUrlForZhSlug(zhSlug);\n    } else if (cleanPath === "/zh/gongju") {', '      koUrl = getKoUrlForZhSlug(zhSlug);\n      arUrl = getArUrlForZhSlug(zhSlug);\n    } else if (cleanPath === "/zh/gongju") {')
code = code.replace('      koUrl = "/ko/dogu";\n    } else if (cleanPath === "/zh/guanyu-women") {', '      koUrl = "/ko/dogu";\n      arUrl = "/ar/adawat";\n    } else if (cleanPath === "/zh/guanyu-women") {')
code = code.replace('      koUrl = "/ko/hoesa-sogae";\n    } else if (cleanPath === "/zh/yinsi-zhengce") {', '      koUrl = "/ko/hoesa-sogae";\n      arUrl = "/ar/man-nahnu";\n    } else if (cleanPath === "/zh/yinsi-zhengce") {')
code = code.replace('      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n    } else if (cleanPath === "/zh/fuwu-tiaokuan") {', '      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n      arUrl = "/ar/siyasat-al-khususiyah";\n    } else if (cleanPath === "/zh/fuwu-tiaokuan") {')
code = code.replace('      koUrl = "/ko/iyong-yakgwan";\n    } else {', '      koUrl = "/ko/iyong-yakgwan";\n      arUrl = "/ar/shurut-al-khidmah";\n    } else {')
code = code.replace('      koUrl = "/ko" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isKo) {', '      koUrl = "/ko" + (enUrl === "/" ? "" : enUrl);\n      arUrl = "/ar" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isKo) {')

# 7. Add arUrl to other languages
langs = [
    ('Ko', 'ko', 'dogu', 'hoesa-sogae', 'gaein-jeongbo-cheori-bangchim', 'iyong-yakgwan'),
    ('Ja', 'ja', 'tsuru', 'watashitachi-ni-tsuite', 'puraibasi-porisi', 'riyou-kiyaku'),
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
        f'      zhUrl = "/zh";\n    }} else if (cleanPath.startsWith("/{code_prefix}/{tools_seg}/")) {{',
        f'      zhUrl = "/zh";\n      arUrl = "/ar";\n    }} else if (cleanPath.startsWith("/{code_prefix}/{tools_seg}/")) {{'
    )
    # 2. tool
    code = code.replace(
        f'      zhUrl = getZhUrlFor{Name}Slug({slug_var});\n    }} else if (cleanPath === "/{code_prefix}/{tools_seg}") {{',
        f'      zhUrl = getZhUrlFor{Name}Slug({slug_var});\n      arUrl = getArUrlFor{Name}Slug({slug_var});\n    }} else if (cleanPath === "/{code_prefix}/{tools_seg}") {{'
    )
    # 3. tools catalog
    code = code.replace(
        f'      zhUrl = "/zh/gongju";\n    }} else if (cleanPath === "/{code_prefix}/{about_seg}") {{',
        f'      zhUrl = "/zh/gongju";\n      arUrl = "/ar/adawat";\n    }} else if (cleanPath === "/{code_prefix}/{about_seg}") {{'
    )
    # 4. about
    code = code.replace(
        f'      zhUrl = "/zh/guanyu-women";\n    }} else if (cleanPath === "/{code_prefix}/{priv_seg}") {{',
        f'      zhUrl = "/zh/guanyu-women";\n      arUrl = "/ar/man-nahnu";\n    }} else if (cleanPath === "/{code_prefix}/{priv_seg}") {{'
    )
    # 5. privacy
    code = code.replace(
        f'      zhUrl = "/zh/yinsi-zhengce";\n    }} else if (cleanPath === "/{code_prefix}/{terms_seg}") {{',
        f'      zhUrl = "/zh/yinsi-zhengce";\n      arUrl = "/ar/siyasat-al-khususiyah";\n    }} else if (cleanPath === "/{code_prefix}/{terms_seg}") {{'
    )
    # 6. terms
    code = code.replace(
        f'      zhUrl = "/zh/fuwu-tiaokuan";\n    }} else {{',
        f'      zhUrl = "/zh/fuwu-tiaokuan";\n      arUrl = "/ar/shurut-al-khidmah";\n    }} else {{'
    )
    # 7. fallback
    code = code.replace(
        f'      zhUrl = `/zh${{enUrl === "/" ? "" : enUrl}}`;\n    }}',
        f'      zhUrl = `/zh${{enUrl === "/" ? "" : enUrl}}`;\n      arUrl = `/ar${{enUrl === "/" ? "" : enUrl}}`;\n    }}'
    )

# English block
code = code.replace(
    '      zhUrl = "/zh";\n    } else if (cleanPath.startsWith("/tools/")) {',
    '      zhUrl = "/zh";\n      arUrl = "/ar";\n    } else if (cleanPath.startsWith("/tools/")) {'
)
code = code.replace(
    '      zhUrl = getZhUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {',
    '      zhUrl = getZhUrlForEnSlug(enSlug);\n      arUrl = getArUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {'
)
code = code.replace(
    '      zhUrl = "/zh/gongju";\n    } else if (cleanPath === "/about") {',
    '      zhUrl = "/zh/gongju";\n      arUrl = "/ar/adawat";\n    } else if (cleanPath === "/about") {'
)
code = code.replace(
    '      zhUrl = "/zh/guanyu-women";\n    } else if (cleanPath === "/privacy") {',
    '      zhUrl = "/zh/guanyu-women";\n      arUrl = "/ar/man-nahnu";\n    } else if (cleanPath === "/privacy") {'
)
code = code.replace(
    '      zhUrl = "/zh/yinsi-zhengce";\n    } else if (cleanPath === "/terms") {',
    '      zhUrl = "/zh/yinsi-zhengce";\n      arUrl = "/ar/siyasat-al-khususiyah";\n    } else if (cleanPath === "/terms") {'
)
code = code.replace(
    '      zhUrl = "/zh/fuwu-tiaokuan";\n    } else {',
    '      zhUrl = "/zh/fuwu-tiaokuan";\n      arUrl = "/ar/shurut-al-khidmah";\n    } else {'
)
code = code.replace(
    '      zhUrl = `/zh${cleanPath === "/" ? "" : cleanPath}`;\n    }',
    '      zhUrl = `/zh${cleanPath === "/" ? "" : cleanPath}`;\n      arUrl = `/ar${cleanPath === "/" ? "" : cleanPath}`;\n    }'
)

# 8. Labels
code = code.replace('const homeHref = isZh ? "/zh" :', 'const homeHref = isAr ? "/ar" : isZh ? "/zh" :')
code = code.replace('const toolsHref = isZh ? "/zh/gongju" :', 'const toolsHref = isAr ? "/ar/adawat" : isZh ? "/zh/gongju" :')
code = code.replace('const homeLabel = isZh ? "首页" :', 'const homeLabel = isAr ? "الرئيسية" : isZh ? "首页" :')
code = code.replace('const toolsLabel = isZh ? "工具库" :', 'const toolsLabel = isAr ? "دليل الأدوات" : isZh ? "工具库" :')
code = code.replace('const langLabel = isZh ? "🇨🇳 ZH" :', 'const langLabel = isAr ? "🇦🇪 AR" : isZh ? "🇨🇳 ZH" :')
code = code.replace('isZh ? "语言 / Language"', 'isAr ? "اللغة / Language" : isZh ? "语言 / Language"')

# 9. ALL_LANGUAGES in both places
code = re.sub(r'(!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv && !isRo && !isId && !isRu && !isUk && !isVi && !isJa && !isKo && !isZh)', r'\1 && !isAr', code)

ar_entry = '    { code: "ar", label: "AR", name: "العربية", flag: "🇦🇪", url: arUrl, active: isAr },\n  ];'
code = code.replace(
    '    { code: "zh", label: "ZH", name: "中文", flag: "🇨🇳", url: zhUrl, active: isZh },\n  ];',
    '    { code: "zh", label: "ZH", name: "中文", flag: "🇨🇳", url: zhUrl, active: isZh },\n' + ar_entry
)

with open('src/components/Header.tsx', 'w', encoding='utf-8') as f:
    f.write(code)

print('Header.tsx updated successfully for Arabic!')

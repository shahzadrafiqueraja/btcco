import os
import re

with open('src/components/Header.tsx', 'r', encoding='utf-8') as f:
    code = f.read()

# 1. Imports from slug-map
zh_imports = '''  getZhUrlForEnSlug,
  getZhUrlForEsSlug,
  getZhUrlForDeSlug,
  getZhUrlForFrSlug,
  getZhUrlForPtSlug,
  getZhUrlForItSlug,
  getZhUrlForNlSlug,
  getZhUrlForPlSlug,
  getZhUrlForTrSlug,
  getZhUrlForSvSlug,
  getZhUrlForRoSlug,
  getZhUrlForIdSlug,
  getZhUrlForRuSlug,
  getZhUrlForUkSlug,
  getZhUrlForViSlug,
  getZhUrlForJaSlug,
  getZhUrlForKoSlug,
  getEnUrlForZhSlug,
  getEsUrlForZhSlug,
  getDeUrlForZhSlug,
  getFrUrlForZhSlug,
  getPtUrlForZhSlug,
  getItUrlForZhSlug,
  getNlUrlForZhSlug,
  getPlUrlForZhSlug,
  getTrUrlForZhSlug,
  getSvUrlForZhSlug,
  getRoUrlForZhSlug,
  getIdUrlForZhSlug,
  getRuUrlForZhSlug,
  getUkUrlForZhSlug,
  getViUrlForZhSlug,
  getJaUrlForZhSlug,
  getKoUrlForZhSlug,
'''
code = code.replace('  getViUrlForKoSlug,\n  getJaUrlForKoSlug,\n', '  getViUrlForKoSlug,\n  getJaUrlForKoSlug,\n' + zh_imports)

# 2. isZh detection
code = code.replace('const isKo = cleanPath.startsWith("/ko");', 'const isKo = cleanPath.startsWith("/ko");\n  const isZh = cleanPath.startsWith("/zh");')

# 3. Document lang sync & useEffect deps
code = code.replace('document.documentElement.lang = isKo ? "ko"', 'document.documentElement.lang = isZh ? "zh" : isKo ? "ko"')
code = code.replace(', isJa, isKo]);', ', isJa, isKo, isZh]);')

# 4. let zhUrl = "/zh";
code = code.replace('let koUrl = "/ko";', 'let koUrl = "/ko";\n  let zhUrl = "/zh";')

# 5. Prepend if (isZh) { ... } before if (isKo) {
zh_block = '''  if (isZh) {
    zhUrl = cleanPath;

    if (cleanPath === "/zh") {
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
    } else if (cleanPath.startsWith("/zh/gongju/")) {
      const zhSlug = cleanPath.replace("/zh/gongju/", "");
      enUrl = getEnUrlForZhSlug(zhSlug);
      esUrl = getEsUrlForZhSlug(zhSlug);
      deUrl = getDeUrlForZhSlug(zhSlug);
      frUrl = getFrUrlForZhSlug(zhSlug);
      ptUrl = getPtUrlForZhSlug(zhSlug);
      itUrl = getItUrlForZhSlug(zhSlug);
      nlUrl = getNlUrlForZhSlug(zhSlug);
      plUrl = getPlUrlForZhSlug(zhSlug);
      trUrl = getTrUrlForZhSlug(zhSlug);
      svUrl = getSvUrlForZhSlug(zhSlug);
      roUrl = getRoUrlForZhSlug(zhSlug);
      idUrl = getIdUrlForZhSlug(zhSlug);
      ruUrl = getRuUrlForZhSlug(zhSlug);
      ukUrl = getUkUrlForZhSlug(zhSlug);
      viUrl = getViUrlForZhSlug(zhSlug);
      jaUrl = getJaUrlForZhSlug(zhSlug);
      koUrl = getKoUrlForZhSlug(zhSlug);
    } else if (cleanPath === "/zh/gongju") {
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
    } else if (cleanPath === "/zh/guanyu-women") {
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
    } else if (cleanPath === "/zh/yinsi-zhengce") {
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
    } else if (cleanPath === "/zh/fuwu-tiaokuan") {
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
    } else {
      enUrl = cleanPath.replace(/^\\/zh/, "") || "/";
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
    }
  } else '''

code = code.replace('  if (isKo) {', zh_block + 'if (isKo) {')

# 6. Add zhUrl to isKo block
code = code.replace('      jaUrl = "/ja";\n    } else if (cleanPath.startsWith("/ko/dogu/")) {', '      jaUrl = "/ja";\n      zhUrl = "/zh";\n    } else if (cleanPath.startsWith("/ko/dogu/")) {')
code = code.replace('      jaUrl = getJaUrlForKoSlug(koSlug);\n    } else if (cleanPath === "/ko/dogu") {', '      jaUrl = getJaUrlForKoSlug(koSlug);\n      zhUrl = getZhUrlForKoSlug(koSlug);\n    } else if (cleanPath === "/ko/dogu") {')
code = code.replace('      jaUrl = "/ja/tsuru";\n    } else if (cleanPath === "/ko/hoesa-sogae") {', '      jaUrl = "/ja/tsuru";\n      zhUrl = "/zh/gongju";\n    } else if (cleanPath === "/ko/hoesa-sogae") {')
code = code.replace('      jaUrl = "/ja/watashitachi-ni-tsuite";\n    } else if (cleanPath === "/ko/gaein-jeongbo-cheori-bangchim") {', '      jaUrl = "/ja/watashitachi-ni-tsuite";\n      zhUrl = "/zh/guanyu-women";\n    } else if (cleanPath === "/ko/gaein-jeongbo-cheori-bangchim") {')
code = code.replace('      jaUrl = "/ja/puraibasi-porisi";\n    } else if (cleanPath === "/ko/iyong-yakgwan") {', '      jaUrl = "/ja/puraibasi-porisi";\n      zhUrl = "/zh/yinsi-zhengce";\n    } else if (cleanPath === "/ko/iyong-yakgwan") {')
code = code.replace('      jaUrl = "/ja/riyou-kiyaku";\n    } else {', '      jaUrl = "/ja/riyou-kiyaku";\n      zhUrl = "/zh/fuwu-tiaokuan";\n    } else {')
code = code.replace('      jaUrl = "/ja" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isJa) {', '      jaUrl = "/ja" + (enUrl === "/" ? "" : enUrl);\n      zhUrl = "/zh" + (enUrl === "/" ? "" : enUrl);\n    }\n  } else if (isJa) {')

# 7. Add zhUrl to other languages
langs = [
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
        f'      koUrl = "/ko";\n    }} else if (cleanPath.startsWith("/{code_prefix}/{tools_seg}/")) {{',
        f'      koUrl = "/ko";\n      zhUrl = "/zh";\n    }} else if (cleanPath.startsWith("/{code_prefix}/{tools_seg}/")) {{'
    )
    # 2. tool
    code = code.replace(
        f'      koUrl = getKoUrlFor{Name}Slug({slug_var});\n    }} else if (cleanPath === "/{code_prefix}/{tools_seg}") {{',
        f'      koUrl = getKoUrlFor{Name}Slug({slug_var});\n      zhUrl = getZhUrlFor{Name}Slug({slug_var});\n    }} else if (cleanPath === "/{code_prefix}/{tools_seg}") {{'
    )
    # 3. tools catalog
    code = code.replace(
        f'      koUrl = "/ko/dogu";\n    }} else if (cleanPath === "/{code_prefix}/{about_seg}") {{',
        f'      koUrl = "/ko/dogu";\n      zhUrl = "/zh/gongju";\n    }} else if (cleanPath === "/{code_prefix}/{about_seg}") {{'
    )
    # 4. about
    code = code.replace(
        f'      koUrl = "/ko/hoesa-sogae";\n    }} else if (cleanPath === "/{code_prefix}/{priv_seg}") {{',
        f'      koUrl = "/ko/hoesa-sogae";\n      zhUrl = "/zh/guanyu-women";\n    }} else if (cleanPath === "/{code_prefix}/{priv_seg}") {{'
    )
    # 5. privacy
    code = code.replace(
        f'      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n    }} else if (cleanPath === "/{code_prefix}/{terms_seg}") {{',
        f'      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n      zhUrl = "/zh/yinsi-zhengce";\n    }} else if (cleanPath === "/{code_prefix}/{terms_seg}") {{'
    )
    # 6. terms
    code = code.replace(
        f'      koUrl = "/ko/iyong-yakgwan";\n    }} else {{',
        f'      koUrl = "/ko/iyong-yakgwan";\n      zhUrl = "/zh/fuwu-tiaokuan";\n    }} else {{'
    )
    # 7. fallback
    code = code.replace(
        f'      koUrl = `/ko${{enUrl === "/" ? "" : enUrl}}`;\n    }}',
        f'      koUrl = `/ko${{enUrl === "/" ? "" : enUrl}}`;\n      zhUrl = `/zh${{enUrl === "/" ? "" : enUrl}}`;\n    }}'
    )

# English block
code = code.replace(
    '      koUrl = "/ko";\n    } else if (cleanPath.startsWith("/tools/")) {',
    '      koUrl = "/ko";\n      zhUrl = "/zh";\n    } else if (cleanPath.startsWith("/tools/")) {'
)
code = code.replace(
    '      koUrl = getKoUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {',
    '      koUrl = getKoUrlForEnSlug(enSlug);\n      zhUrl = getZhUrlForEnSlug(enSlug);\n    } else if (cleanPath === "/tools") {'
)
code = code.replace(
    '      koUrl = "/ko/dogu";\n    } else if (cleanPath === "/about") {',
    '      koUrl = "/ko/dogu";\n      zhUrl = "/zh/gongju";\n    } else if (cleanPath === "/about") {'
)
code = code.replace(
    '      koUrl = "/ko/hoesa-sogae";\n    } else if (cleanPath === "/privacy") {',
    '      koUrl = "/ko/hoesa-sogae";\n      zhUrl = "/zh/guanyu-women";\n    } else if (cleanPath === "/privacy") {'
)
code = code.replace(
    '      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n    } else if (cleanPath === "/terms") {',
    '      koUrl = "/ko/gaein-jeongbo-cheori-bangchim";\n      zhUrl = "/zh/yinsi-zhengce";\n    } else if (cleanPath === "/terms") {'
)
code = code.replace(
    '      koUrl = "/ko/iyong-yakgwan";\n    } else {',
    '      koUrl = "/ko/iyong-yakgwan";\n      zhUrl = "/zh/fuwu-tiaokuan";\n    } else {'
)
code = code.replace(
    '      koUrl = `/ko${cleanPath === "/" ? "" : cleanPath}`;\n    }',
    '      koUrl = `/ko${cleanPath === "/" ? "" : cleanPath}`;\n      zhUrl = `/zh${cleanPath === "/" ? "" : cleanPath}`;\n    }'
)

# 8. Labels
code = code.replace('const homeHref = isKo ? "/ko" :', 'const homeHref = isZh ? "/zh" : isKo ? "/ko" :')
code = code.replace('const toolsHref = isKo ? "/ko/dogu" :', 'const toolsHref = isZh ? "/zh/gongju" : isKo ? "/ko/dogu" :')
code = code.replace('const homeLabel = isKo ? "홈" :', 'const homeLabel = isZh ? "首页" : isKo ? "홈" :')
code = code.replace('const toolsLabel = isKo ? "도구 목록" :', 'const toolsLabel = isZh ? "工具库" : isKo ? "도구 목록" :')
code = code.replace('const langLabel = isKo ? "🇰🇷 KO" :', 'const langLabel = isZh ? "🇨🇳 ZH" : isKo ? "🇰🇷 KO" :')
code = code.replace('isJa ? "言語 / Language"', 'isZh ? "语言 / Language" : isJa ? "言語 / Language"')

# 9. ALL_LANGUAGES in both places
code = re.sub(r'(!isEs && !isDe && !isFr && !isPt && !isIt && !isNl && !isPl && !isTr && !isSv && !isRo && !isId && !isRu && !isUk && !isVi && !isJa && !isKo)', r'\1 && !isZh', code)

zh_entry = '    { code: "zh", label: "ZH", name: "中文", flag: "🇨🇳", url: zhUrl, active: isZh },\n  ];'
code = code.replace(
    '    { code: "ko", label: "KO", name: "한국어", flag: "🇰🇷", url: koUrl, active: isKo },\n  ];',
    '    { code: "ko", label: "KO", name: "한국어", flag: "🇰🇷", url: koUrl, active: isKo },\n' + zh_entry
)

with open('src/components/Header.tsx', 'w', encoding='utf-8') as f:
    f.write(code)

print('Header.tsx updated successfully for Chinese!')

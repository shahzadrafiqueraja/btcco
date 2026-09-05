import os

registries = [
    "src/lib/tool-seo.ts",
    "src/lib/tool-seo-es.ts",
    "src/lib/tool-seo-de.ts",
    "src/lib/tool-seo-fr.ts",
    "src/lib/tool-seo-pt.ts",
    "src/lib/tool-seo-it.ts",
    "src/lib/tool-seo-nl.ts",
    "src/lib/tool-seo-pl.ts",
    "src/lib/tool-seo-tr.ts",
    "src/lib/tool-seo-sv.ts",
    "src/lib/tool-seo-ro.ts",
    "src/lib/tool-seo-id.ts",
    "src/lib/tool-seo-ru.ts",
    "src/lib/tool-seo-uk.ts",
    "src/lib/tool-seo-vi.ts",
    "src/lib/tool-seo-ja.ts",
    "src/lib/tool-seo-ko.ts",
]

for reg in registries:
    with open(reg, "r", encoding="utf-8") as f:
        c = f.read()
    if "zhUrl" not in c:
        # Add const zhUrl line
        if 'const koUrl = `${SITE}/ko/dogu/${koSlug}`;' in c:
            # tool-seo-ko.ts
            c = c.replace(
                '  const koUrl = `${SITE}/ko/dogu/${koSlug}`;',
                '  const koUrl = `${SITE}/ko/dogu/${koSlug}`;\n  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;'
            )
        else:
            c = c.replace(
                '  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;',
                '  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;\n  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;'
            )
        # Add zh: zhUrl in alternates.languages
        c = c.replace(
            '        ko: koUrl,',
            '        ko: koUrl,\n        zh: zhUrl,'
        )
        with open(reg, "w", encoding="utf-8") as f:
            f.write(c)
        print(f"Updated registry: {reg}")

core_languages = [
    ("", ["src/app/page.tsx", "src/app/tools/page.tsx", "src/app/about/page.tsx", "src/app/privacy/page.tsx", "src/app/terms/page.tsx"]),
    ("es", ["src/app/es/page.tsx", "src/app/es/herramientas/page.tsx", "src/app/es/sobre-nosotros/page.tsx", "src/app/es/privacidad/page.tsx", "src/app/es/terminos/page.tsx"]),
    ("de", ["src/app/de/page.tsx", "src/app/de/werkzeuge/page.tsx", "src/app/de/ueber-uns/page.tsx", "src/app/de/datenschutz/page.tsx", "src/app/de/nutzungsbedingungen/page.tsx"]),
    ("fr", ["src/app/fr/page.tsx", "src/app/fr/outils/page.tsx", "src/app/fr/a-propos/page.tsx", "src/app/fr/confidentialite/page.tsx", "src/app/fr/conditions/page.tsx"]),
    ("pt", ["src/app/pt/page.tsx", "src/app/pt/ferramentas/page.tsx", "src/app/pt/sobre-nos/page.tsx", "src/app/pt/privacidade/page.tsx", "src/app/pt/termos/page.tsx"]),
    ("it", ["src/app/it/page.tsx", "src/app/it/strumenti/page.tsx", "src/app/it/chi-siamo/page.tsx", "src/app/it/privacy/page.tsx", "src/app/it/termini/page.tsx"]),
    ("nl", ["src/app/nl/page.tsx", "src/app/nl/tools/page.tsx", "src/app/nl/over-ons/page.tsx", "src/app/nl/privacy/page.tsx", "src/app/nl/voorwaarden/page.tsx"]),
    ("pl", ["src/app/pl/page.tsx", "src/app/pl/narzedzia/page.tsx", "src/app/pl/o-nas/page.tsx", "src/app/pl/prywatnosc/page.tsx", "src/app/pl/regulamin/page.tsx"]),
    ("tr", ["src/app/tr/page.tsx", "src/app/tr/araclar/page.tsx", "src/app/tr/hakkimizda/page.tsx", "src/app/tr/gizlilik/page.tsx", "src/app/tr/kosullar/page.tsx"]),
    ("sv", ["src/app/sv/page.tsx", "src/app/sv/verktyg/page.tsx", "src/app/sv/om-oss/page.tsx", "src/app/sv/integritetspolicy/page.tsx", "src/app/sv/anvandarvillkor/page.tsx"]),
    ("ro", ["src/app/ro/page.tsx", "src/app/ro/instrumente/page.tsx", "src/app/ro/despre-noi/page.tsx", "src/app/ro/politica-de-confidentialitate/page.tsx", "src/app/ro/termeni-si-conditii/page.tsx"]),
    ("id", ["src/app/id/page.tsx", "src/app/id/alat/page.tsx", "src/app/id/tentang-kami/page.tsx", "src/app/id/kebijakan-privasi/page.tsx", "src/app/id/syarat-ketentuan/page.tsx"]),
    ("ru", ["src/app/ru/page.tsx", "src/app/ru/instrumenty/page.tsx", "src/app/ru/o-nas/page.tsx", "src/app/ru/politika-konfidencialnosti/page.tsx", "src/app/ru/usloviya-ispolzovaniya/page.tsx"]),
    ("uk", ["src/app/uk/page.tsx", "src/app/uk/instrumenty/page.tsx", "src/app/uk/pro-nas/page.tsx", "src/app/uk/polityka-konfidentsiinosti/page.tsx", "src/app/uk/umovy-vykorystannya/page.tsx"]),
    ("vi", ["src/app/vi/page.tsx", "src/app/vi/cong-cu/page.tsx", "src/app/vi/ve-chung-toi/page.tsx", "src/app/vi/chinh-sach-bao-mat/page.tsx", "src/app/vi/dieu-khoan-su-dung/page.tsx"]),
    ("ja", ["src/app/ja/page.tsx", "src/app/ja/tsuru/page.tsx", "src/app/ja/watashitachi-ni-tsuite/page.tsx", "src/app/ja/puraibasi-porisi/page.tsx", "src/app/ja/riyou-kiyaku/page.tsx"]),
    ("ko", ["src/app/ko/page.tsx", "src/app/ko/dogu/page.tsx", "src/app/ko/hoesa-sogae/page.tsx", "src/app/ko/gaein-jeongbo-cheori-bangchim/page.tsx", "src/app/ko/iyong-yakgwan/page.tsx"]),
]

zh_targets = [
    ('      ko: "https://btcco.online/ko",', '      zh: "https://btcco.online/zh",'),
    ('      ko: "https://btcco.online/ko/dogu",', '      zh: "https://btcco.online/zh/gongju",'),
    ('      ko: "https://btcco.online/ko/hoesa-sogae",', '      zh: "https://btcco.online/zh/guanyu-women",'),
    ('      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",', '      zh: "https://btcco.online/zh/yinsi-zhengce",'),
    ('      ko: "https://btcco.online/ko/iyong-yakgwan",', '      zh: "https://btcco.online/zh/fuwu-tiaokuan",'),
]

for lang, pages in core_languages:
    for idx, page in enumerate(pages):
        if not os.path.exists(page):
            print(f"File missing: {page}")
            continue
        with open(page, "r", encoding="utf-8") as f:
            content = f.read()
        target_after, target_add = zh_targets[idx]
        if 'zh: "https://btcco.online/zh' not in content:
            if target_after in content:
                content = content.replace(target_after, f"{target_after}\n{target_add}")
                with open(page, "w", encoding="utf-8") as f:
                    f.write(content)
                print(f"Updated core page: {page}")
            else:
                print(f"Target pattern not found in {page}")

print("All 17 registries and 85 core pages updated with Chinese hreflang!")

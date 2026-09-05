import re

# Read slug-map to get top tools
with open("src/lib/slug-map.ts", "r", encoding="utf-8") as f:
    slug_map = f.read()

top_ids = [
    "bitcoin-profit-calculator",
    "bitcoin-dca-calculator",
    "satoshi-converter",
    "fear-greed-index",
    "bitcoin-halving-countdown",
    "mining-profitability-calculator",
]

top_tools = []
chunks = slug_map.split("  {\n    id: ")
for c in chunks:
    for tid in top_ids:
        if c.startswith('"' + tid + '"'):
            icon = re.search(r'icon:\s*"([^"]+)"', c).group(1)
            slug = re.search(r'arSlug:\s*"([^"]+)"', c).group(1)
            name = re.search(r'nameAr:\s*"([^"]+)"', c).group(1)
            top_tools.append({"id": tid, "slug": slug, "name": name, "icon": icon})

print("Found top tools:", len(top_tools))
for t in top_tools:
    print(t)

# 1. Update Footer.tsx
with open("src/components/Footer.tsx", "r", encoding="utf-8") as f:
    footer = f.read()

topToolsArLines = ["const topToolsAr = ["]
for t in top_tools:
    topToolsArLines.append(f'  {{ slug: "{t["slug"]}", icon: "{t["icon"]}", name: "{t["name"]}" }},')
topToolsArLines.append("];\n\n")
topToolsArStr = "\n".join(topToolsArLines)

if "topToolsAr" not in footer:
    footer = footer.replace("const topToolsZh = [", topToolsArStr + "const topToolsZh = [")

    footer = footer.replace(
        'const isZh = pathname.startsWith("/zh");',
        'const isZh = pathname.startsWith("/zh");\n  const isAr = pathname.startsWith("/ar");'
    )

    footer = footer.replace(
        'const homeHref = isZh ? "/zh"',
        'const homeHref = isAr ? "/ar" : isZh ? "/zh"'
    )

    footer = footer.replace(
        'const tagline = isZh',
        'const tagline = isAr\n    ? "أدوات وحاسبات بيتكوين مالية وكمية مجانية للمستثمرين والمتداولين حول العالم"\n    : isZh'
    )

    footer = footer.replace(
        'const toolsHeading = isZh ? "工具库"',
        'const toolsHeading = isAr ? "الأدوات" : isZh ? "工具库"'
    )

    footer = footer.replace(
        'const companyHeading = isZh ? "公司信息"',
        'const companyHeading = isAr ? "معلومات الموقع" : isZh ? "公司信息"'
    )

    footer = footer.replace(
        'const disclaimerHeading = isZh ? "免责声明"',
        'const disclaimerHeading = isAr ? "إخلاء المسؤولية القانونية والمالية" : isZh ? "免责声明"'
    )

    arCompanyLinks = """  const companyLinks = isAr
    ? [
        { label: "من نحن", href: "/ar/man-nahnu" },
        { label: "سياسة الخصوصية", href: "/ar/siyasat-al-khususiyah" },
        { label: "شروط الخدمة", href: "/ar/shurut-al-khidmah" },
      ]
    : isZh"""

    footer = footer.replace('  const companyLinks = isZh', arCompanyLinks)

    footer = footer.replace(
        'isZh ? topToolsZh :',
        'isAr ? topToolsAr : isZh ? topToolsZh :'
    )

    footer = footer.replace(
        'isZh ? "/zh/gongju" :',
        'isAr ? "/ar/adawat" : isZh ? "/zh/gongju" :'
    )

    footer = footer.replace(
        'isZh ? "查看全部 35+ 款工具 →" :',
        'isAr ? "عرض جميع الأدوات (35+) ←" : isZh ? "查看全部 35+ 款工具 →" :'
    )

    footer = footer.replace(
        'isZh ? "© 2026 BTCCO.online — 保留所有权利。"',
        'isAr ? "© 2026 BTCCO.online — جميع الحقوق محفوظة." : isZh ? "© 2026 BTCCO.online — 保留所有权利。"'
    )

    footer = footer.replace(
        '{isZh ? "非金融或投资建议"',
        '{isAr ? "ليس نصيحة مالية أو استثمارية" : isZh ? "非金融或投资建议"'
    )

    with open("src/components/Footer.tsx", "w", encoding="utf-8") as f:
        f.write(footer)
    print("Updated Footer.tsx for Arabic!")

# 2. Update BTCPriceTicker.tsx
with open("src/components/BTCPriceTicker.tsx", "r", encoding="utf-8") as f:
    ticker = f.read()

if 'lang === "ar"' not in ticker:
    ticker = ticker.replace(
        '{lang === "zh" ? "实时 · 1分钟缓存"',
        '{lang === "ar" ? "مباشر · تحديث كل دقيقة" : lang === "zh" ? "实时 · 1分钟缓存"'
    )
    with open("src/components/BTCPriceTicker.tsx", "w", encoding="utf-8") as f:
        f.write(ticker)
    print("Updated BTCPriceTicker.tsx for Arabic!")

# 3. Update BTCAnalysisDashboard.tsx
with open("src/components/BTCAnalysisDashboard.tsx", "r", encoding="utf-8") as f:
    dash = f.read()

if "isAr" not in dash:
    dash = dash.replace(
        'const isZh = lang === "zh" || pathname?.startsWith("/zh");',
        'const isZh = lang === "zh" || pathname?.startsWith("/zh");\n  const isAr = lang === "ar" || pathname?.startsWith("/ar");'
    )

    dash = dash.replace(
        'isZh\n        ? (score >= 3 ? "强烈买入" : score >= 1 ? "买入" : score <= -3 ? "强烈卖出" : score <= -1 ? "卖出" : "中立")',
        'isAr\n        ? (score >= 3 ? "شراء قوي" : score >= 1 ? "شراء" : score <= -3 ? "بيع قوي" : score <= -1 ? "بيع" : "محايد")\n        : isZh\n        ? (score >= 3 ? "强烈买入" : score >= 1 ? "买入" : score <= -3 ? "强烈卖出" : score <= -1 ? "卖出" : "中立")'
    )

    dash = dash.replace(
        'isZh ? "zh-CN" :',
        'isAr ? "ar-AE" : isZh ? "zh-CN" :'
    )

    dash = dash.replace(
        '{isZh ? "综合市场量化信号"',
        '{isAr ? "إشارات التحليل الفني والكمي للسوق" : isZh ? "综合市场量化信号"'
    )

    with open("src/components/BTCAnalysisDashboard.tsx", "w", encoding="utf-8") as f:
        f.write(dash)
    print("Updated BTCAnalysisDashboard.tsx for Arabic!")

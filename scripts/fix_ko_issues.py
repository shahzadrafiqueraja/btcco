import os

# 1. Fix src/app/ko/page.tsx
with open("src/app/ko/page.tsx", "r", encoding="utf-8") as f:
    ko_page = f.read()

ko_page = ko_page.replace(
    '<BTCPriceTicker initialPrice={btcPrice} lang="ko" />',
    '<BTCPriceTicker price={btcPrice} label="비트코인 실시간 가격" lang="ko" />'
)
ko_page = ko_page.replace(
    '<BTCAnalysisDashboard btcPrice={btcPrice} lang="ko" />',
    '<BTCAnalysisDashboard lang="ko" />'
)

with open("src/app/ko/page.tsx", "w", encoding="utf-8") as f:
    f.write(ko_page)
print("Fixed src/app/ko/page.tsx")

# 2. Fix the 16 registries: add `const koUrl = ...` right after `const jaUrl = ...`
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
]

for reg in registries:
    with open(reg, "r", encoding="utf-8") as f:
        c = f.read()
    
    if "const koUrl = " not in c:
        if "src/lib/tool-seo-ja.ts" in reg:
            target = "  const jaUrl = `${SITE}/ja/tsuru/${jaSlug}`;"
            replacement = "  const jaUrl = `${SITE}/ja/tsuru/${jaSlug}`;\n  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;"
        else:
            target = "  const jaUrl = mapping ? `${SITE}/ja/tsuru/${mapping.jaSlug}` : `${SITE}/ja/tsuru`;"
            replacement = "  const jaUrl = mapping ? `${SITE}/ja/tsuru/${mapping.jaSlug}` : `${SITE}/ja/tsuru`;\n  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;"
        
        if target in c:
            c = c.replace(target, replacement)
            with open(reg, "w", encoding="utf-8") as f:
                f.write(c)
            print(f"Added const koUrl to {reg}")
        else:
            print(f"Target not found in {reg}")

print("All fixes applied successfully!")
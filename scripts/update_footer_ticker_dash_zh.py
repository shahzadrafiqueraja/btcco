import os

# 1. Update Footer.tsx
with open("src/components/Footer.tsx", "r", encoding="utf-8") as f:
    footer = f.read()

topToolsZhStr = """const topToolsZh = [
  { slug: "bitcoin-shouyi-jisuanqi", icon: "💰", name: "比特币收益计算器" },
  { slug: "bitcoin-dca-dingtou-jisuanqi", icon: "📅", name: "比特币DCA定投收益计算器" },
  { slug: "satoshi-huansuanqi", icon: "₿", name: "聪(Satoshi)换算器" },
  { slug: "konghuang-tanlan-zhishu", icon: "😱", name: "加密货币恐慌与贪婪指数" },
  { slug: "bitcoin-jianban-daojishi", icon: "⏰", name: "比特币减半倒计时" },
  { slug: "bitcoin-wakuang-shouyi-jisuanqi", icon: "⛏️", name: "比特币挖矿收益计算器" },
];\n\n"""

if "topToolsZh" not in footer:
    footer = footer.replace("const topToolsKo = [", topToolsZhStr + "const topToolsKo = [")

    footer = footer.replace(
        'const isKo = pathname.startsWith("/ko");',
        'const isKo = pathname.startsWith("/ko");\n  const isZh = pathname.startsWith("/zh");'
    )

    footer = footer.replace(
        'const homeHref = isKo ? "/ko"',
        'const homeHref = isZh ? "/zh" : isKo ? "/ko"'
    )

    footer = footer.replace(
        'const tagline = isKo',
        'const tagline = isZh\n    ? "面向全球加密货币投资者的全免费比特币计算器与专业行情量化分析工具"\n    : isKo'
    )

    footer = footer.replace(
        'const toolsHeading = isKo ? "도구"',
        'const toolsHeading = isZh ? "工具库" : isKo ? "도구"'
    )

    footer = footer.replace(
        'const companyHeading = isKo ? "회사 정보"',
        'const companyHeading = isZh ? "公司信息" : isKo ? "회사 정보"'
    )

    footer = footer.replace(
        'const disclaimerHeading = isKo ? "법적 고지 및 면책"',
        'const disclaimerHeading = isZh ? "免责声明" : isKo ? "법적 고지 및 면책"'
    )

    zhCompanyLinks = """  const companyLinks = isZh
    ? [
        { label: "关于我们", href: "/zh/guanyu-women" },
        { label: "隐私政策", href: "/zh/yinsi-zhengce" },
        { label: "服务条款", href: "/zh/fuwu-tiaokuan" },
      ]
    : isKo"""

    footer = footer.replace('  const companyLinks = isKo', zhCompanyLinks)

    footer = footer.replace(
        'isKo ? topToolsKo :',
        'isZh ? topToolsZh : isKo ? topToolsKo :'
    )

    footer = footer.replace(
        'isKo ? "/ko/dogu" :',
        'isZh ? "/zh/gongju" : isKo ? "/ko/dogu" :'
    )

    footer = footer.replace(
        'isKo ? "전체 35+ 도구 모두 보기 →" :',
        'isZh ? "查看全部 35+ 款工具 →" : isKo ? "전체 35+ 도구 모두 보기 →" :'
    )

    footer = footer.replace(
        'isKo ? "© 2026 BTCCO.online — 모든 권리 보유."',
        'isZh ? "© 2026 BTCCO.online — 保留所有权利。" : isKo ? "© 2026 BTCCO.online — 모든 권리 보유."'
    )

    footer = footer.replace(
        '{isKo ? "금융 및 투자 조언이 아닙니다"',
        '{isZh ? "非金融或投资建议" : isKo ? "금융 및 투자 조언이 아닙니다"'
    )

    with open("src/components/Footer.tsx", "w", encoding="utf-8") as f:
        f.write(footer)
    print("Updated Footer.tsx for Chinese!")

# 2. Update BTCPriceTicker.tsx
with open("src/components/BTCPriceTicker.tsx", "r", encoding="utf-8") as f:
    ticker = f.read()

if 'lang === "zh"' not in ticker:
    ticker = ticker.replace(
        '{lang === "ko" ? "실시간 · 1분 캐시"',
        '{lang === "zh" ? "实时 · 1分钟缓存" : lang === "ko" ? "실시간 · 1분 캐시"'
    )
    with open("src/components/BTCPriceTicker.tsx", "w", encoding="utf-8") as f:
        f.write(ticker)
    print("Updated BTCPriceTicker.tsx for Chinese!")

# 3. Update BTCAnalysisDashboard.tsx
with open("src/components/BTCAnalysisDashboard.tsx", "r", encoding="utf-8") as f:
    dash = f.read()

if "isZh" not in dash:
    dash = dash.replace(
        'const isKo = lang === "ko" || pathname?.startsWith("/ko");',
        'const isKo = lang === "ko" || pathname?.startsWith("/ko");\n  const isZh = lang === "zh" || pathname?.startsWith("/zh");'
    )

    dash = dash.replace(
        'isKo\n        ? (score >= 3 ? "적극 매수" : score >= 1 ? "매수" : score <= -3 ? "적극 매도" : score <= -1 ? "매도" : "중립")',
        'isZh\n        ? (score >= 3 ? "强烈买入" : score >= 1 ? "买入" : score <= -3 ? "强烈卖出" : score <= -1 ? "卖出" : "中立")\n        : isKo\n        ? (score >= 3 ? "적극 매수" : score >= 1 ? "매수" : score <= -3 ? "적극 매도" : score <= -1 ? "매도" : "중립")'
    )

    dash = dash.replace(
        'isKo ? "ko-KR" :',
        'isZh ? "zh-CN" : isKo ? "ko-KR" :'
    )

    dash = dash.replace(
        '{isKo ? "종합 시장 분석 시그널"',
        '{isZh ? "综合市场量化信号" : isKo ? "종합 시장 분석 시그널"'
    )

    with open("src/components/BTCAnalysisDashboard.tsx", "w", encoding="utf-8") as f:
        f.write(dash)
    print("Updated BTCAnalysisDashboard.tsx for Chinese!")

import os

# 1. Update Footer.tsx
with open("src/components/Footer.tsx", "r", encoding="utf-8") as f:
    footer = f.read()

topToolsKoStr = """const topToolsKo = [
  { slug: "bitcoin-suik-gyesangi", icon: "💰", name: "비트코인 수익률 계산기" },
  { slug: "bitcoin-dca-jeoknip-gyesangi", icon: "📅", name: "비트코인 DCA 적립식 계산기" },
  { slug: "satoshi-krw-byeonhwan-gyesangi", icon: "₿", name: "사토시-원화(KRW) 환산기" },
  { slug: "bitcoin-gongpo-tamyok-jisu", icon: "😱", name: "공포 & 탐욕 지수 (Fear & Greed)" },
  { slug: "bitcoin-bangamgi-kaunteudaun", icon: "⏰", name: "비트코인 반감기 카운트다운" },
  { slug: "chaegul-suikseong-gyesangi", icon: "⛏️", name: "비트코인 채굴 수익성 계산기" },
];\n\n"""

if "topToolsKo" not in footer:
    footer = footer.replace("const topToolsJa = [", topToolsKoStr + "const topToolsJa = [")

    footer = footer.replace(
        'const isJa = pathname.startsWith("/ja");',
        'const isJa = pathname.startsWith("/ja");\n  const isKo = pathname.startsWith("/ko");'
    )

    footer = footer.replace(
        'const homeHref = isJa ? "/ja"',
        'const homeHref = isKo ? "/ko" : isJa ? "/ja"'
    )

    footer = footer.replace(
        'const tagline = isJa',
        'const tagline = isKo\n    ? "전 세계 암호화폐 투자자를 위한 완전 무료 비트코인 계산기 및 시장 분석 도구"\n    : isJa'
    )

    footer = footer.replace(
        'const toolsHeading = isJa ? "ツール"',
        'const toolsHeading = isKo ? "도구" : isJa ? "ツール"'
    )

    footer = footer.replace(
        'const companyHeading = isJa ? "企業情報"',
        'const companyHeading = isKo ? "회사 정보" : isJa ? "企業情報"'
    )

    footer = footer.replace(
        'const disclaimerHeading = isJa ? "免責事項"',
        'const disclaimerHeading = isKo ? "법적 고지 및 면책" : isJa ? "免責事項"'
    )

    koCompanyLinks = """  const companyLinks = isKo
    ? [
        { label: "회사 소개", href: "/ko/hoesa-sogae" },
        { label: "개인정보 처리방침", href: "/ko/gaein-jeongbo-cheori-bangchim" },
        { label: "이용약관", href: "/ko/iyong-yakgwan" },
      ]
    : isJa"""

    footer = footer.replace('  const companyLinks = isJa', koCompanyLinks)

    footer = footer.replace(
        'isJa ? topToolsJa :',
        'isKo ? topToolsKo : isJa ? topToolsJa :'
    )

    footer = footer.replace(
        'isJa ? "/ja/tsuru" :',
        'isKo ? "/ko/dogu" : isJa ? "/ja/tsuru" :'
    )

    footer = footer.replace(
        'isJa ? "全35+ツールをすべて見る →" :',
        'isKo ? "전체 35+ 도구 모두 보기 →" : isJa ? "全35+ツールをすべて見る →" :'
    )

    footer = footer.replace(
        'isJa ? "© 2026 BTCCO.online — 無断転載を禁じます。"',
        'isKo ? "© 2026 BTCCO.online — 모든 권리 보유." : isJa ? "© 2026 BTCCO.online — 無断転載を禁じます。"'
    )

    footer = footer.replace(
        '{isJa ? "投資助言ではありません"',
        '{isKo ? "금융 및 투자 조언이 아닙니다" : isJa ? "投資助言ではありません"'
    )

    with open("src/components/Footer.tsx", "w", encoding="utf-8") as f:
        f.write(footer)
    print("Updated Footer.tsx for Korean!")

# 2. Update BTCPriceTicker.tsx
with open("src/components/BTCPriceTicker.tsx", "r", encoding="utf-8") as f:
    ticker = f.read()

if 'lang === "ko"' not in ticker:
    ticker = ticker.replace(
        '{lang === "ja" ? "リアルタイム · キャッシュ1分"',
        '{lang === "ko" ? "실시간 · 1분 캐시" : lang === "ja" ? "リアルタイム · キャッシュ1分"'
    )
    with open("src/components/BTCPriceTicker.tsx", "w", encoding="utf-8") as f:
        f.write(ticker)
    print("Updated BTCPriceTicker.tsx for Korean!")

# 3. Update BTCAnalysisDashboard.tsx
with open("src/components/BTCAnalysisDashboard.tsx", "r", encoding="utf-8") as f:
    dash = f.read()

if "isKo" not in dash:
    dash = dash.replace(
        'const isJa = lang === "ja" || pathname?.startsWith("/ja");',
        'const isJa = lang === "ja" || pathname?.startsWith("/ja");\n  const isKo = lang === "ko" || pathname?.startsWith("/ko");'
    )

    dash = dash.replace(
        'isJa\n        ? (score >= 3 ? "強い買い" : score >= 1 ? "買い" : score <= -3 ? "強い売り" : score <= -1 ? "売り" : "中立")',
        'isKo\n        ? (score >= 3 ? "적극 매수" : score >= 1 ? "매수" : score <= -3 ? "적극 매도" : score <= -1 ? "매도" : "중립")\n        : isJa\n        ? (score >= 3 ? "強い買い" : score >= 1 ? "買い" : score <= -3 ? "強い売り" : score <= -1 ? "売り" : "中立")'
    )

    dash = dash.replace(
        'isJa ? "ja-JP" :',
        'isKo ? "ko-KR" : isJa ? "ja-JP" :'
    )

    dash = dash.replace(
        '{isJa ? "総合市場シグナル"',
        '{isKo ? "종합 시장 분석 시그널" : isJa ? "総合市場シグナル"'
    )

    with open("src/components/BTCAnalysisDashboard.tsx", "w", encoding="utf-8") as f:
        f.write(dash)
    print("Updated BTCAnalysisDashboard.tsx for Korean!")
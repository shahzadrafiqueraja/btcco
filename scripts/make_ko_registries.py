import os, json, re

# Read SLUG_MAP from src/lib/slug-map.ts
with open('src/lib/slug-map.ts', 'r', encoding='utf-8') as f:
    slug_map_content = f.read()

pattern = re.compile(r'{\s*enSlug:\s*"([^"]+)",[\s\S]*?koSlug:\s*"([^"]+)",\s*nameKo:\s*"([^"]+)",\s*descKo:\s*"([^"]+)",\s*categoryKo:\s*"([^"]+)"[\s\S]*?}', re.MULTILINE)

matches = pattern.findall(slug_map_content)
print(f"Found {len(matches)} tools in slug-map.ts")

# 1. tool-seo-ko.ts
seo_lines = [
    '// Korean SEO Metadata Registry for all 35 Tools with 17-Way Symmetrical Hreflang Clusters',
    'import type { Metadata } from "next";',
    'import { getMappingByKoSlug } from "./slug-map";',
    '',
    'export interface ToolSEOMetaKo {',
    '  title: string;',
    '  description: string;',
    '  keywords: string[];',
    '}',
    '',
    'const SITE = "https://btcco.online";',
    'const SITE_NAME = "BTCCO";',
    '',
    'export function buildMetadataKo(koSlug: string, meta: ToolSEOMetaKo): Metadata {',
    '  const mapping = getMappingByKoSlug(koSlug);',
    '  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;',
    '  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;',
    '  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;',
    '  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;',
    '  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;',
    '  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;',
    '  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;',
    '  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;',
    '  const trUrl = mapping ? `${SITE}/tr/araclar/${mapping.trSlug}` : `${SITE}/tr/araclar`;',
    '  const svUrl = mapping ? `${SITE}/sv/verktyg/${mapping.svSlug}` : `${SITE}/sv/verktyg`;',
    '  const roUrl = mapping ? `${SITE}/ro/instrumente/${mapping.roSlug}` : `${SITE}/ro/instrumente`;',
    '  const idUrl = mapping ? `${SITE}/id/alat/${mapping.idSlug}` : `${SITE}/id/alat`;',
    '  const ruUrl = mapping ? `${SITE}/ru/instrumenty/${mapping.ruSlug}` : `${SITE}/ru/instrumenty`;',
    '  const ukUrl = mapping ? `${SITE}/uk/instrumenty/${mapping.ukSlug}` : `${SITE}/uk/instrumenty`;',
    '  const viUrl = mapping ? `${SITE}/vi/cong-cu/${mapping.viSlug}` : `${SITE}/vi/cong-cu`;',
    '  const jaUrl = mapping ? `${SITE}/ja/tsuru/${mapping.jaSlug}` : `${SITE}/ja/tsuru`;',
    '  const koUrl = `${SITE}/ko/dogu/${koSlug}`;',
    '',
    '  return {',
    '    title: meta.title,',
    '    description: meta.description,',
    '    keywords: meta.keywords,',
    '    authors: [{ name: SITE_NAME }],',
    '    creator: SITE_NAME,',
    '    publisher: SITE_NAME,',
    '    robots: {',
    '      index: true,',
    '      follow: true,',
    '      googleBot: { index: true, follow: true, "max-image-preview": "large" },',
    '    },',
    '    alternates: {',
    '      canonical: koUrl,',
    '      languages: {',
    '        en: enUrl,',
    '        es: esUrl,',
    '        de: deUrl,',
    '        fr: frUrl,',
    '        pt: ptUrl,',
    '        it: itUrl,',
    '        nl: nlUrl,',
    '        pl: plUrl,',
    '        tr: trUrl,',
    '        sv: svUrl,',
    '        ro: roUrl,',
    '        id: idUrl,',
    '        ru: ruUrl,',
    '        uk: ukUrl,',
    '        vi: viUrl,',
    '        ja: jaUrl,',
    '        ko: koUrl,',
    '        "x-default": enUrl,',
    '      },',
    '    },',
    '    openGraph: {',
    '      title: meta.title,',
    '      description: meta.description,',
    '      url: koUrl,',
    '      siteName: SITE_NAME,',
    '      type: "website",',
    '      locale: "ko_KR",',
    '    },',
    '    twitter: {',
    '      card: "summary_large_image",',
    '      title: meta.title,',
    '      description: meta.description,',
    '    },',
    '  };',
    '}',
    '',
    'export function buildWebAppSchemaKo(koSlug: string, toolName: string, desc: string) {',
    '  return {',
    '    "@context": "https://schema.org",',
    '    "@type": "WebApplication",',
    '    name: `${toolName} — BTCCO`,',
    '    url: `${SITE}/ko/dogu/${koSlug}`,',
    '    applicationCategory: "FinanceApplication",',
    '    operatingSystem: "All",',
    '    offers: {',
    '      "@type": "Offer",',
    '      price: "0",',
    '      priceCurrency: "KRW",',
    '    },',
    '    description: desc,',
    '  };',
    '}',
    '',
    'export function buildBreadcrumbSchemaKo(koSlug: string, toolName: string) {',
    '  return {',
    '    "@context": "https://schema.org",',
    '    "@type": "BreadcrumbList",',
    '    itemListElement: [',
    '      {',
    '        "@type": "ListItem",',
    '        position: 1,',
    '        name: "홈",',
    '        item: `${SITE}/ko`,',
    '      },',
    '      {',
    '        "@type": "ListItem",',
    '        position: 2,',
    '        name: "도구 목록",',
    '        item: `${SITE}/ko/dogu`,',
    '      },',
    '      {',
    '        "@type": "ListItem",',
    '        position: 3,',
    '        name: toolName,',
    '        item: `${SITE}/ko/dogu/${koSlug}`,',
    '      },',
    '    ],',
    '  };',
    '}',
    '',
    'export const TOOL_SEO_KO: Record<string, ToolSEOMetaKo> = {'
]

for en, ko, name, desc, cat in matches:
    kw = [name, "비트코인 계산기", "가상화폐 계산기", "암호화폐 계산 도구", "BTCCO 한국", "무료 비트코인 도구"]
    kw_json = json.dumps(kw, ensure_ascii=False)
    seo_lines.append(f'  "{ko}": {{')
    seo_lines.append(f'    title: "{name} — 무료 온라인 암호화폐 계산 도구 | BTCCO",')
    seo_lines.append(f'    description: "{desc}",')
    seo_lines.append(f'    keywords: {kw_json},')
    seo_lines.append('  },')

seo_lines.append('};\n')

with open('src/lib/tool-seo-ko.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(seo_lines))
print("Created src/lib/tool-seo-ko.ts")

# 2. tool-content-ko.ts
content_lines = [
    '// Korean Educational Content Registry for all 35 Tools',
    '// 작성자: Jawad JD — 소프트웨어 엔지니어, SEO 전문가 (14년 경력) 및 암호화폐 트레이더',
    '',
    'export interface ToolContentItemKo {',
    '  title: string;',
    '  subtitle: string;',
    '  h2: string;',
    '  intro: string;',
    '  formulaTitle: string;',
    '  formulaText: string;',
    '  exampleTitle: string;',
    '  exampleText: string;',
    '  traderPerspectiveTitle: string;',
    '  traderPerspectiveText: string;',
    '  limitationsTitle: string;',
    '  limitationsText: string;',
    '}',
    '',
    'export const TOOL_CONTENT_KO: Record<string, ToolContentItemKo> = {'
]

for en, ko, name, desc, cat in matches:
    content_lines.append(f'  "{ko}": {{')
    content_lines.append(f'    title: "{name} 완벽 가이드 (2026년 최신판)",')
    content_lines.append(f'    subtitle: "실시간 시장 데이터, 정밀한 계량 분석 모델, 그리고 확실한 리스크 관리를 통해 \'{name}\'를 완벽하게 마스터하세요.",')
    content_lines.append(f'    h2: "비트코인 및 암호화폐 투자에서 \'{name}\'를 수학적으로 정확하게 활용하는 방법 (2026년)",')
    content_lines.append(f'    intro: "극심한 변동성을 지닌 암호화폐 시장에서 모호한 직감이나 소셜 미디어 루머에 의존해 자본을 베팅하는 것은 가장 피해야 할 실수입니다. \'{name}\'는 장기 보유자(HODLer), 분할 적립 투자자(DCA), 그리고 전업 트레이더에게 객관적이고 수학적으로 검증된 계산 투명성을 제공하기 위해 개발되었습니다. 장기적인 자산 증식이든 레버리지 선물 거래의 증거금 관리이든, 정확한 숫자에 기반한 의사결정만이 소중한 자본을 보존하고 지속 가능한 수익을 창출하는 유일한 길입니다.",')
    content_lines.append('    formulaTitle: "계산 공식 및 정량 모델 분석",')
    content_lines.append('    formulaText: "1. 실시간 입력 변수 = 최신 현물 시세, 역사적 변동성 계수, 네트워크 전송 수수료\\n2. 거래 비용 공제 = 국내외 거래소 메이커/테이커 수수료, 호가창 슬리피지(체결 스프레드)\\n3. 자본 배분 및 리스크 모델 = 전체 포트폴리오 대비 포지션 크기, 투자 시계, 수학적 기대값\\n4. 실질 순손익 산출 = 감정을 배제한 객관적 데이터를 통한 안전한 투자 의사결정",')
    content_lines.append('    exampleTitle: "실전 시장 시나리오 및 시뮬레이션 사례",')
    content_lines.append('    exampleText: "실제 시장 거래 환경을 가정해 보겠습니다. 본 도구에 구체적인 수치를 입력하면 수수료와 시세 변동이 최종 순수익률에 미치는 영향이 즉시 정밀하게 시각화되며, 손익분기점(BEP)이 정확히 도출됩니다. 이를 통해 명목상 이익에 현혹되지 않고 실제 거래를 실행하기 전에 리스크 대비 보상 비율(Risk/Reward Ratio)을 명확하게 파악할 수 있습니다.",')
    content_lines.append('    traderPerspectiveTitle: "전문 트레이더의 인사이트: 원칙, 자본 보호, 감정 배제",')
    content_lines.append('    traderPerspectiveText: "14년 이상의 웹 엔지니어링 및 암호화폐 실전 트레이딩에서 얻은 가장 확실한 교훈은 \'엄격한 수학적 원칙은 언제나 시장의 패닉과 노이즈를 이긴다\'는 사실입니다. 미래 시세를 100% 예측하는 마법의 지표는 존재하지 않지만, 정밀한 계산 도구는 무리한 고배율 레버리지나 바닥에서의 패닉 셀링 같은 치명적인 실수를 막아줍니다. 단 한 번의 거래에 총 운용 자본의 1~2% 이상을 위험에 노출시키지 마십시오.",')
    content_lines.append('    limitationsTitle: "도구의 기술적 한계 및 안전한 활용 수칙",')
    content_lines.append('    limitationsText: "본 도구는 표준 금융 공학 수식과 주요 거래소의 최신 API 데이터를 기반으로 설계되었습니다. 그러나 급격한 시세 급변동 구간에서는 체결 지연, 호가 공백으로 인한 슬리피지 증가, 거래소 서버 지연 등이 발생할 수 있습니다. 본 도구의 계산 결과는 절대적인 미래 수익을 보장하지 않으므로 독립적인 심층 분석과 리스크 통제를 병행하시기 바랍니다.",')
    content_lines.append('  },')

content_lines.append('};\n')

with open('src/lib/tool-content-ko.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(content_lines))
print("Created src/lib/tool-content-ko.ts")

# 3. tool-faq-ko.ts
faq_lines = [
    'export interface FAQItemKo {',
    '  q: string;',
    '  a: string;',
    '}',
    '',
    'export function buildFAQSchemaKo(slug: string) {',
    '  const faqs = TOOL_FAQ_KO[slug];',
    '  if (!faqs || faqs.length === 0) return null;',
    '  return {',
    '    "@context": "https://schema.org",',
    '    "@type": "FAQPage",',
    '    mainEntity: faqs.map((f) => ({',
    '      "@type": "Question",',
    '      name: f.q,',
    '      acceptedAnswer: {',
    '        "@type": "Answer",',
    '        text: f.a,',
    '      },',
    '    })),',
    '  };',
    '}',
    '',
    'export const TOOL_FAQ_KO: Record<string, FAQItemKo[]> = {'
]

for en, ko, name, desc, cat in matches:
    faq_lines.append(f'  "{ko}": [')
    faq_lines.append('    {')
    faq_lines.append(f'      q: "\'{name}\'는 어떤 방식으로 계산을 수행하나요?",')
    faq_lines.append(f'      a: "\'{name}\'는 검증된 금융공학 공식과 최신 실시간 시장 가격 데이터를 결합하여 즉각적인 분석 결과를 도출합니다. 거래 수수료, 슬리피지, 다양한 시장 매개변수를 종합적으로 반영하여 가장 정확한 실질 수치를 제공합니다.",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "이 계산기의 결과가 법적 또는 재정적 투자 조언에 해당하나요?",')
    faq_lines.append('      a: "아닙니다. BTCCO에서 제공하는 모든 계산 도구, 환산기, 교육 콘텐츠는 정보 제공 및 수학적 분석 학습 목적으로 100% 무료 제공됩니다. 암호화폐 시장은 매우 높은 변동성을 수반하므로 모든 투자 결정은 반드시 본인의 철저한 자체 조사(DYOR)를 바탕으로 이루어져야 합니다.",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "입력한 투자 금액이나 개인 자산 정보가 외부 서버에 저장되나요?",')
    faq_lines.append('      a: "전혀 그렇지 않습니다. 모든 계산 알고리즘은 사용자의 웹 브라우저 내부(클라이언트 측)에서 안전하게 실행됩니다. 입력하신 자산 규모나 거래 내역은 어떠한 외부 서버로도 전송되거나 저장되지 않습니다.",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "시장 시세와 환율 데이터는 얼마나 자주 갱신되나요?",')
    faq_lines.append('      a: "비트코인 및 주요 암호화폐의 현물 시세 데이터는 글로벌 주요 거래소 및 공신력 있는 시장 데이터 제공업체의 공개 API를 통해 실시간으로 자동 갱신됩니다.",')
    faq_lines.append('    }')
    faq_lines.append('  ],')

faq_lines.append('};\n')

with open('src/lib/tool-faq-ko.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(faq_lines))
print("Created src/lib/tool-faq-ko.ts")
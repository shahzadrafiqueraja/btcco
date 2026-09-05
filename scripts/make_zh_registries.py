import os, json, re

with open('src/lib/slug-map.ts', 'r', encoding='utf-8') as f:
    slug_map_content = f.read()

pattern = re.compile(r'{\s*enSlug:\s*"([^"]+)",[\s\S]*?zhSlug:\s*"([^"]+)",\s*nameZh:\s*"([^"]+)",\s*descZh:\s*"([^"]+)",\s*categoryZh:\s*"([^"]+)"[\s\S]*?}', re.MULTILINE)

matches = pattern.findall(slug_map_content)
print(f"Found {len(matches)} tools in slug-map.ts for zh")

if len(matches) != 35:
    print(f"Error: expected 35 matches, got {len(matches)}")
    exit(1)

# 1. tool-seo-zh.ts
seo_lines = [
    '// Chinese SEO Metadata Registry for all 35 Tools with 18-Way Symmetrical Hreflang Clusters',
    'import type { Metadata } from "next";',
    'import { getMappingByZhSlug } from "./slug-map";',
    '',
    'export interface ToolSEOMetaZh {',
    '  title: string;',
    '  description: string;',
    '  keywords: string[];',
    '}',
    '',
    'const SITE = "https://btcco.online";',
    'const SITE_NAME = "BTCCO";',
    '',
    'export function buildMetadataZh(zhSlug: string, meta: ToolSEOMetaZh): Metadata {',
    '  const mapping = getMappingByZhSlug(zhSlug);',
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
    '  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;',
    '  const zhUrl = `${SITE}/zh/gongju/${zhSlug}`;',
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
    '      canonical: zhUrl,',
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
    '        zh: zhUrl,',
    '        "x-default": enUrl,',
    '      },',
    '    },',
    '    openGraph: {',
    '      title: meta.title,',
    '      description: meta.description,',
    '      url: zhUrl,',
    '      siteName: SITE_NAME,',
    '      type: "website",',
    '      locale: "zh_CN",',
    '    },',
    '    twitter: {',
    '      card: "summary_large_image",',
    '      title: meta.title,',
    '      description: meta.description,',
    '    },',
    '  };',
    '}',
    '',
    'export function buildWebAppSchemaZh(zhSlug: string, toolName: string, desc: string) {',
    '  return {',
    '    "@context": "https://schema.org",',
    '    "@type": "WebApplication",',
    '    name: `${toolName} — BTCCO`,',
    '    url: `${SITE}/zh/gongju/${zhSlug}`,',
    '    applicationCategory: "FinanceApplication",',
    '    operatingSystem: "All",',
    '    offers: {',
    '      "@type": "Offer",',
    '      price: "0",',
    '      priceCurrency: "CNY",',
    '    },',
    '    description: desc,',
    '  };',
    '}',
    '',
    'export function buildBreadcrumbSchemaZh(zhSlug: string, toolName: string) {',
    '  return {',
    '    "@context": "https://schema.org",',
    '    "@type": "BreadcrumbList",',
    '    itemListElement: [',
    '      {',
    '        "@type": "ListItem",',
    '        position: 1,',
    '        name: "首页",',
    '        item: `${SITE}/zh`,',
    '      },',
    '      {',
    '        "@type": "ListItem",',
    '        position: 2,',
    '        name: "工具库",',
    '        item: `${SITE}/zh/gongju`,',
    '      },',
    '      {',
    '        "@type": "ListItem",',
    '        position: 3,',
    '        name: toolName,',
    '        item: `${SITE}/zh/gongju/${zhSlug}`,',
    '      },',
    '    ],',
    '  };',
    '}',
    '',
    'export const TOOL_SEO_ZH: Record<string, ToolSEOMetaZh> = {'
]

for en, zh, name, desc, cat in matches:
    kw = [name, "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"]
    kw_json = json.dumps(kw, ensure_ascii=False)
    seo_lines.append(f'  "{zh}": {{')
    seo_lines.append(f'    title: "{name} — 免费在线加密货币计算工具 | BTCCO",')
    seo_lines.append(f'    description: "{desc}",')
    seo_lines.append(f'    keywords: {kw_json},')
    seo_lines.append('  },')

seo_lines.append('};\n')

with open('src/lib/tool-seo-zh.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(seo_lines))
print("Created src/lib/tool-seo-zh.ts")

# 2. tool-content-zh.ts
content_lines = [
    '// Chinese Educational Content Registry for all 35 Tools',
    '// 作者: Jawad JD — 软件工程师、14年SEO实战专家及加密货币资深交易员',
    '',
    'export interface ToolContentItemZh {',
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
    'export const TOOL_CONTENT_ZH: Record<string, ToolContentItemZh> = {'
]

for en, zh, name, desc, cat in matches:
    content_lines.append(f'  "{zh}": {{')
    content_lines.append(f'    title: "{name} 全面实战指南 (2026年最新版)",')
    content_lines.append(f'    subtitle: "结合实时链上数据、严谨量化模型与前沿风险管理，助您透彻掌握 \'{name}\' 的核心逻辑。",')
    content_lines.append(f'    h2: "如何在加密货币投资与交易中以严谨数学思维科学运用 \'{name}\' (2026年)",')
    content_lines.append(f'    intro: "在充满剧烈波动与信息噪音的加密货币市场中，盲目凭直觉或社交媒体传闻下注是导致亏损的最大根源。\'{name}\' 专为长期持有者(HODLer)、定期定额定投者(DCA)以及专业交易员量身打造，提供透明、客观且经过严密数学验证的计算工具。无论是面对长周期的资产沉淀还是高杠杆合约的风险控制，只有基于精准数据的理性决策，才能在守护本金安全的前提下实现复利增长。",')
    content_lines.append('    formulaTitle: "底层计算公式与量化金融模型解析",')
    content_lines.append('    formulaText: "1. 实时输入参数 = 最新现货行情、历史波动率加权因子、网络转账费率\\n2. 摩擦成本扣除 = 交易所挂单/吃单费率、订单簿滑点及资金费率损耗\\n3. 资产配置与风控模型 = 占总资金风险敞口比例、投资时间周期、数学期望值\\n4. 净收益与盈亏临界点 = 剔除情绪干扰的客观数据结果，指导科学仓位管理",')
    content_lines.append('    exampleTitle: "真实市场情境测算与模拟操作案例",')
    content_lines.append('    exampleText: "假设在当前市场环境下进行实际操作，在上方工具中输入具体数值后，系统将即时呈现手续费扣除后的真实净收益，并精确计算保本平衡点(BEP)。这使投资者在执行挂单之前，能够清晰洞察潜在收益与风险下行空间的真实比例(Risk/Reward Ratio)，杜绝被表面浮盈蒙蔽。",')
    content_lines.append('    traderPerspectiveTitle: "资深交易员视角：铁律、本金防护与纪律执行",')
    content_lines.append('    traderPerspectiveText: "从14年工程架构与实盘交易的深厚经验中，我总结出一条永恒真理：严格的数学纪律永远能战胜市场的恐慌与狂热。市场上不存在能百发百中预测未来的神级指标，但精确的量化工具能够防止致命的过度借贷与追涨杀跌。永远牢记风险控制第一原则：单笔交易承担的净风险不得超过总可用本金的1%至2%之间。",')
    content_lines.append('    limitationsTitle: "工具的技术局限性及理性使用守则",')
    content_lines.append('    limitationsText: "本工具基于行业标准金融工程模型及主流公开市场API构建。但在市场极端行情波动、瞬时流动性匮乏或交易所网络堵塞时，实际成交可能会出现额外滑点或延迟。本工具的测算结果仅供参考与策略辅助，不构成未来投资收益的绝对保证，请务必保持独立研判并做好严格的止损管理。",')
    content_lines.append('  },')

content_lines.append('};\n')

with open('src/lib/tool-content-zh.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(content_lines))
print("Created src/lib/tool-content-zh.ts")

# 3. tool-faq-zh.ts
faq_lines = [
    'export interface FAQItemZh {',
    '  q: string;',
    '  a: string;',
    '}',
    '',
    'export function buildFAQSchemaZh(slug: string) {',
    '  const faqs = TOOL_FAQ_ZH[slug];',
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
    'export const TOOL_FAQ_ZH: Record<string, FAQItemZh[]> = {'
]

for en, zh, name, desc, cat in matches:
    faq_lines.append(f'  "{zh}": [')
    faq_lines.append('    {')
    faq_lines.append(f'      q: "\'{name}\' 的核心计算原理是什么？",')
    faq_lines.append(f'      a: "\'{name}\' 结合了业界通用的金融工程算法与主流交易所的实时公开行情数据。通过综合考虑交易手续费、滑点成本及核心市场变量，为您提供客观透明且即时的测算结果，规避人为估算带来的误差。",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "本计算器的测算结果是否构成金融或投资建议？",')
    faq_lines.append('      a: "不构成。BTCCO 提供的所有工具、换算器及教育分析文章仅供学习研究与个人策略模拟参考，属于完全免费的公益工具。加密货币具有极高的价格波动性，任何买卖决策均需建立在您独立的尽职调查(DYOR)与风险评估之上。",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "我在计算器中输入的财务与持仓数据是否会被上传或泄露？",')
    faq_lines.append('      a: "绝对不会。所有计算均在您的本地浏览器前端(Client Side)独立运行，无需绑定钱包或注册账号。您的任何输入数据都不会传输至任何外部服务器，最大程度保障您的数字资产隐私与安全。",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "工具中的比特币行情与实时汇率数据更新频率是怎样的？",')
    faq_lines.append('      a: "行情数据通过全球权威数据服务商及顶级交易所API实时获取并进行轻量级缓存，确保在保持界面极致流畅的同时，为您呈现最贴近市场即时价格的准确参考。",')
    faq_lines.append('    }')
    faq_lines.append('  ],')

faq_lines.append('};\n')

with open('src/lib/tool-faq-zh.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(faq_lines))
print("Created src/lib/tool-faq-zh.ts")

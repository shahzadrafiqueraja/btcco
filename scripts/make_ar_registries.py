import os, json, re

with open('src/lib/slug-map.ts', 'r', encoding='utf-8') as f:
    slug_map_content = f.read()

pattern = re.compile(r'{\s*enSlug:\s*"([^"]+)",[\s\S]*?arSlug:\s*"([^"]+)",\s*nameAr:\s*"([^"]+)",\s*descAr:\s*"([^"]+)",\s*categoryAr:\s*"([^"]+)"[\s\S]*?}', re.MULTILINE)

matches = pattern.findall(slug_map_content)
print(f"Found {len(matches)} tools in slug-map.ts for ar")

if len(matches) != 35:
    print(f"Error: expected 35 matches, got {len(matches)}")
    exit(1)

# 1. tool-seo-ar.ts
seo_lines = [
    '// Arabic SEO Metadata Registry for all 35 Tools with 19-Way Symmetrical Hreflang Clusters',
    'import type { Metadata } from "next";',
    'import { getMappingByArSlug } from "./slug-map";',
    '',
    'export interface ToolSEOMetaAr {',
    '  title: string;',
    '  description: string;',
    '  keywords: string[];',
    '}',
    '',
    'const SITE = "https://btcco.online";',
    'const SITE_NAME = "BTCCO";',
    '',
    'export function buildMetadataAr(arSlug: string, meta: ToolSEOMetaAr): Metadata {',
    '  const mapping = getMappingByArSlug(arSlug);',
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
    '  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;',
    '  const arUrl = `${SITE}/ar/adawat/${arSlug}`;',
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
    '      canonical: arUrl,',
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
    '        ar: arUrl,',
    '        "x-default": enUrl,',
    '      },',
    '    },',
    '    openGraph: {',
    '      title: meta.title,',
    '      description: meta.description,',
    '      url: arUrl,',
    '      siteName: SITE_NAME,',
    '      type: "website",',
    '      locale: "ar_AE",',
    '    },',
    '    twitter: {',
    '      card: "summary_large_image",',
    '      title: meta.title,',
    '      description: meta.description,',
    '    },',
    '  };',
    '}',
    '',
    'export function buildWebAppSchemaAr(arSlug: string, toolName: string, desc: string) {',
    '  return {',
    '    "@context": "https://schema.org",',
    '    "@type": "WebApplication",',
    '    name: `${toolName} — BTCCO`,',
    '    url: `${SITE}/ar/adawat/${arSlug}`,',
    '    applicationCategory: "FinanceApplication",',
    '    operatingSystem: "All",',
    '    offers: {',
    '      "@type": "Offer",',
    '      price: "0",',
    '      priceCurrency: "USD",',
    '    },',
    '    description: desc,',
    '  };',
    '}',
    '',
    'export function buildBreadcrumbSchemaAr(arSlug: string, toolName: string) {',
    '  return {',
    '    "@context": "https://schema.org",',
    '    "@type": "BreadcrumbList",',
    '    itemListElement: [',
    '      {',
    '        "@type": "ListItem",',
    '        position: 1,',
    '        name: "الرئيسية",',
    '        item: `${SITE}/ar`,',
    '      },',
    '      {',
    '        "@type": "ListItem",',
    '        position: 2,',
    '        name: "دليل الأدوات",',
    '        item: `${SITE}/ar/adawat`,',
    '      },',
    '      {',
    '        "@type": "ListItem",',
    '        position: 3,',
    '        name: toolName,',
    '        item: `${SITE}/ar/adawat/${arSlug}`,',
    '      },',
    '    ],',
    '  };',
    '}',
    '',
    'export const TOOL_SEO_AR: Record<string, ToolSEOMetaAr> = {'
]

for en, ar, name, desc, cat in matches:
    kw = [name, "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"]
    kw_json = json.dumps(kw, ensure_ascii=False)
    seo_lines.append(f'  "{ar}": {{')
    seo_lines.append(f'    title: "{name} — أدوات وحاسبات رقمية مجانية | BTCCO",')
    seo_lines.append(f'    description: "{desc}",')
    seo_lines.append(f'    keywords: {kw_json},')
    seo_lines.append('  },')

seo_lines.append('};\n')

with open('src/lib/tool-seo-ar.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(seo_lines))
print("Created src/lib/tool-seo-ar.ts")

# 2. tool-content-ar.ts
content_lines = [
    '// Arabic Educational Content Registry for all 35 Tools',
    '// المؤلف: Jawad JD — مهندس برمجيات، خبير سيو (14 عاماً من الخبرة) ومتداول عملات رقمية',
    '',
    'export interface ToolContentItemAr {',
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
    'export const TOOL_CONTENT_AR: Record<string, ToolContentItemAr> = {'
]

for en, ar, name, desc, cat in matches:
    content_lines.append(f'  "{ar}": {{')
    content_lines.append(f'    title: "دليل شامل ومفصل: {name} (تحديث 2026)",')
    content_lines.append(f'    subtitle: "تعلم كيفية استخدام \'{name}\' باحترافية استناداً إلى بيانات السوق الحية، ونماذج التحليل الكمي، والإدارة الصارمة للمخاطر المالية.",')
    content_lines.append(f'    h2: "كيفية توظيف \'{name}\' بدقة رياضية في استثمارات وتداولات العملات الرقمية (2026)",')
    content_lines.append(f'    intro: "في سوق عالي التقلب وسريع الحركة مثل سوق الكريبتو، يعد الاعتماد على الحدس العاطفي أو شائعات وسائل التواصل الاجتماعي أكبر فخ يقع فيه المستثمرون. تم تصميم أداة \'{name}\' لتمنح المستثمرين على المدى الطويل (HODLers)، ومتبعي استراتيجيات الاستثمار الدوري (DCA)، والمتداولين المحترفين رؤية شفافة ومحسوبة بدقة رياضية. سواء كنت تخطط لتراكم الأصول لأعوام قادمة أو تدير صفقات رافعة مالية بهوامش دقيقة، فإن اتخاذ القرارات بناءً على الأرقام الصرفة هو السبيل الوحيد لحماية رأس المال وتحقيق عوائد مستدامة.",')
    content_lines.append('    formulaTitle: "المعادلات الحسابية والنموذج الكمي المعتمد",')
    content_lines.append('    formulaText: "1. المتغيرات الحية = أحدث أسعار التداول الفورية، معامل التقلب التاريخي، ورسوم شبكة البلوكتشين\\n2. خصم تكاليف التداول = رسوم الصانع والآخذ في المنصات، وفوارق الأسعار والانزلاق السعري (Slippage)\\n3. إدارة رأس المال والمخاطر = نسبة المخاطرة المسموحة من إجمالي المحفظة، والأفق الزمني للاستثمار\\n4. احتساب صافي النتائج = استخلاص أرقام موضوعية خالية من الانحياز النفسي لتوجيه قراراتك بثقة",')
    content_lines.append('    exampleTitle: "سيناريو تطبيقي ومحاكاة لواقع السوق",')
    content_lines.append('    exampleText: "لنفترض تداولاً فعلياً في ظل ظروف السوق الراهنة: بمجرد إدخال أرقامك في الحاسبة أعلاه، ستظهر لك النتائج الصافية فوراً بعد خصم كافة الرسوم والعمولات، مع تحديد سعر التعادل بدقة متناهية. يتيح لك ذلك معرفة نسبة المخاطرة إلى العائد (Risk/Reward Ratio) الحقيقية قبل تنفيذ أي أمر بيع أو شراء في المنصة.",')
    content_lines.append('    traderPerspectiveTitle: "رؤية متداول محترف: الانضباط وحماية رأس المال فوق كل اعتبار",')
    content_lines.append('    traderPerspectiveText: "خلال أكثر من 14 عاماً من العمل في هندسة الأنظمة وتداول العملات المشفرة، تعلمت درساً راسخاً لا يتغير: \'الانضباط الرياضي الصارم يتفوق دائماً على الضجيج العاطفي وموجات الذعر في السوق\'. لا توجد أداة تضمن التنبؤ التام بالمستقبل، لكن الأدوات الدقيقة تمنعك من ارتكاب الأخطاء الفادحة كالإفراط في الرافعة المالية أو البيع بدافع الهلع عند القيعان. لا تخاطر أبداً بأكثر من 1% إلى 2% من رأس مالك الكلي في صفقة واحدة.",')
    content_lines.append('    limitationsTitle: "الحدود الفنية للأداة وإرشادات الاستخدام الآمن",')
    content_lines.append('    limitationsText: "تعتمد هذه الأداة على معادلات الهندسة المالية المعيارية وتتزامن مع بيانات أسعار فورية عبر واجهات برمجة التطبيقات (APIs). ومع ذلك، في لحظات التقلب العنيف في السوق، قد تحدث فوارق طفيفة بسبب الانزلاق السعري في منصات التداول. تذكر دائماً أن نتائج هذه الأداة هي للأغراض التحليلية والتعليمية ولا تشكل ضماناً مستقبلياً أو نصيحة استثمارية مباشرة.",')
    content_lines.append('  },')

content_lines.append('};\n')

with open('src/lib/tool-content-ar.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(content_lines))
print("Created src/lib/tool-content-ar.ts")

# 3. tool-faq-ar.ts
faq_lines = [
    'export interface FAQItemAr {',
    '  q: string;',
    '  a: string;',
    '}',
    '',
    'export function buildFAQSchemaAr(slug: string) {',
    '  const faqs = TOOL_FAQ_AR[slug];',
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
    'export const TOOL_FAQ_AR: Record<string, FAQItemAr[]> = {'
]

for en, ar, name, desc, cat in matches:
    faq_lines.append(f'  "{ar}": [')
    faq_lines.append('    {')
    faq_lines.append(f'      q: "كيف تعمل أداة \'{name}\' وما هي منهجية حساباتها؟",')
    faq_lines.append(f'      a: "تعتمد \'{name}\' على خوارزميات رياضية دقيقة معتمدة في التحليل المالي وتدمجها مع أحدث بيانات أسعار السوق الفورية. تأخذ الأداة في الحسبان رسوم التداول والانزلاق السعري المتوقع لتقديم نتائج صافية وواقعية تعكس ما ستحصل عليه فعلياً.",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "هل نتائج هذه الحاسبة تعتبر نصيحة مالية أو استثمارية؟",')
    faq_lines.append('      a: "كلا، إطلاقاً. كافة الأدوات والحاسبات والمحتوى التعليمي على منصة BTCCO مقدمة مجاناً 100% لأغراض المعرفة والمحاكاة الرقمية فقط. سوق العملات المشفرة ينطوي على مخاطر مرتفعة وتذبذبات حادة، وعليك دوماً إجراء بحثك الخاص والمستقل (DYOR) قبل اتخاذ أي قرار استثماري.",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "هل يتم تخزين أرقامي أو بيانات محفظتي على أي خوادم خارجية؟",')
    faq_lines.append('      a: "لا على الإطلاق. تعمل جميع أدواتنا بالكامل على متصفحك محلياً (من طرف العميل - Client Side). لا نطلب تسجيل الدخول ولا نجمع أو نخزن أي مدخلات مالية أو أرقام تدخلها في الموقع، مما يضمن خصوصيتك التامة.",')
    faq_lines.append('    },')
    faq_lines.append('    {')
    faq_lines.append('      q: "كم مرة يتم تحديث أسعار البيتكوين والعملات في الأداة؟",')
    faq_lines.append('      a: "يتم تحديث أسعار الصرف وأسعار التداول الفورية تلقائياً وبشكل دوري عبر واجهات برمجة التطبيقات الموثوقة لأكبر مزودي بيانات السوق والمنصات العالمية لضمان أعلى مستوى من الدقة والتوافق مع واقع السوق.",')
    faq_lines.append('    }')
    faq_lines.append('  ],')

faq_lines.append('};\n')

with open('src/lib/tool-faq-ar.ts', 'w', encoding='utf-8') as f:
    f.write('\n'.join(faq_lines))
print("Created src/lib/tool-faq-ar.ts")

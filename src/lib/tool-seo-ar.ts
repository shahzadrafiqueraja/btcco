// Arabic SEO Metadata Registry for all 35 Tools with 19-Way Symmetrical Hreflang Clusters
import type { Metadata } from "next";
import { getMappingByArSlug } from "./slug-map";

export interface ToolSEOMetaAr {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataAr(arSlug: string, meta: ToolSEOMetaAr): Metadata {
  const mapping = getMappingByArSlug(arSlug);
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;
  const trUrl = mapping ? `${SITE}/tr/araclar/${mapping.trSlug}` : `${SITE}/tr/araclar`;
  const svUrl = mapping ? `${SITE}/sv/verktyg/${mapping.svSlug}` : `${SITE}/sv/verktyg`;
  const roUrl = mapping ? `${SITE}/ro/instrumente/${mapping.roSlug}` : `${SITE}/ro/instrumente`;
  const idUrl = mapping ? `${SITE}/id/alat/${mapping.idSlug}` : `${SITE}/id/alat`;
  const ruUrl = mapping ? `${SITE}/ru/instrumenty/${mapping.ruSlug}` : `${SITE}/ru/instrumenty`;
  const ukUrl = mapping ? `${SITE}/uk/instrumenty/${mapping.ukSlug}` : `${SITE}/uk/instrumenty`;
  const viUrl = mapping ? `${SITE}/vi/cong-cu/${mapping.viSlug}` : `${SITE}/vi/cong-cu`;
  const jaUrl = mapping ? `${SITE}/ja/tsuru/${mapping.jaSlug}` : `${SITE}/ja/tsuru`;
  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;
  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;
  const arUrl = `${SITE}/ar/adawat/${arSlug}`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    alternates: {
      canonical: arUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        de: deUrl,
        fr: frUrl,
        pt: ptUrl,
        it: itUrl,
        nl: nlUrl,
        pl: plUrl,
        tr: trUrl,
        sv: svUrl,
        ro: roUrl,
        id: idUrl,
        ru: ruUrl,
        uk: ukUrl,
        vi: viUrl,
        ja: jaUrl,
        ko: koUrl,
        zh: zhUrl,
        ar: arUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: arUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "ar_AE",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export function buildWebAppSchemaAr(arSlug: string, toolName: string, desc: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${toolName} — BTCCO`,
    url: `${SITE}/ar/adawat/${arSlug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: desc,
  };
}

export function buildBreadcrumbSchemaAr(arSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: `${SITE}/ar`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "دليل الأدوات",
        item: `${SITE}/ar/adawat`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/ar/adawat/${arSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_AR: Record<string, ToolSEOMetaAr> = {
  "hasibat-arbaha-bitcoin": {
    title: "حاسبة أرباح البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب صافي أرباح وخسائر تداول البيتكوين والعائد على الاستثمار بدقة بعد خصم عمولات ورسوم المنصات بالكامل.",
    keywords: ["حاسبة أرباح البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-dca-bitcoin": {
    title: "حاسبة الاستثمار الدوري DCA في البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "حاكي استراتيجية الاستثمار بمبالغ دورية ثابتة (DCA) وقارنها بالاستثمار دفعة واحدة بناءً على بيانات بينانس التاريخية.",
    keywords: ["حاسبة الاستثمار الدوري DCA في البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "muhawwil-satoshi": {
    title: "محول الساتوشي إلى عملات — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تحويل فوري ودقيق بين الساتوشي (Satoshi) والبيتكوين (BTC) والدولار والدرهم الإماراتي والريال السعودي والعملات العالمية.",
    keywords: ["محول الساتوشي إلى عملات", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "muashir-al-khawf-wal-tamaa-bitcoin": {
    title: "مؤشر الخوف والجشع للبيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تحليل مباشر لمشاعر ونفسية سوق العملات المشفرة مع بيانات تاريخية وتحديد مناطق الشراء عند الخوف الشديد.",
    keywords: ["مؤشر الخوف والجشع للبيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "al-add-al-tanazuli-li-tansif-bitcoin": {
    title: "العد التنازلي لتنصيف البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "عداد تنازلي مباشر لحدث تنصيف البيتكوين القادم في 2028 ومتابعة ارتفاع البلوك ومكافأة التعدين المنخفضة.",
    keywords: ["العد التنازلي لتنصيف البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-ribhiyat-tadeen-bitcoin": {
    title: "حاسبة ربحية تعدين البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب صافي أرباح تعدين البيتكوين اليومية وفترة استرداد رأس المال وفقاً لقوة الهاش واستهلاك الكهرباء وتكلفة الكيلوواط.",
    keywords: ["حاسبة ربحية تعدين البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-al-aid-ala-al-istithmar-roi": {
    title: "حاسبة العائد على الاستثمار في العملات الرقمية — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب النسبة المئوية للعائد على الاستثمار ومضاعف رأس المال والأرباح الصافية بعد خصم عمولات البيع والشراء.",
    keywords: ["حاسبة العائد على الاستثمار في العملات الرقمية", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-daraib-al-umlat-al-raqamiyah": {
    title: "حاسبة ضرائب العملات الرقمية — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تقدير الأرباح الرأسمالية والالتزامات الضريبية لتداولات العملات المشفرة وفق القوانين الإقليمية واستراتيجيات تخفيض الضريبة.",
    keywords: ["حاسبة ضرائب العملات الرقمية", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "madha-law-ishtaraytu-bitcoin": {
    title: "ماذا لو اشتريت البيتكوين في الماضي؟ — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "اكتشف القيمة الحالية لاستثمارك وأرباحك التاريخية إذا كنت قد اشتريت البيتكوين في أي تاريخ منذ عام 2010.",
    keywords: ["ماذا لو اشتريت البيتكوين في الماضي؟", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-sier-al-tasfiyah-crypto": {
    title: "حاسبة سعر التصفية في العقود الآجلة — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب سعر التصفية الإجبارية لصفقات الشراء (Long) والبيع (Short) بدقة لتجنب خسارة الهامش في التداول بالرافعة المالية.",
    keywords: ["حاسبة سعر التصفية في العقود الآجلة", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-mukafaat-al-takhzeen-staking": {
    title: "حاسبة عوائد التخزين المؤقت Staking — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب العائد السنوي البسيط (APR) والمركب (APY) ومكافآت تخزين وتجميد العملات الرقمية بدقة.",
    keywords: ["حاسبة عوائد التخزين المؤقت Staking", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-cagr-muaddal-al-numuw-al-sanawi-bitcoin": {
    title: "حاسبة معدل النمو السنوي المركب CAGR للبيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب معدل النمو السنوي المركب للبيتكوين عبر فترات زمنية مختلفة وقارنه بأداء الذهب ومؤشر S&P 500.",
    keywords: ["حاسبة معدل النمو السنوي المركب CAGR للبيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-hajm-al-safqah-wa-idarat-al-makhatir": {
    title: "حاسبة حجم الصفقة وإدارة المخاطر — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "حدد الحجم المثالي لصفقتك بناءً على رأس مال محفظتك والنسبة المئوية للمخاطرة المسموح بها ومستوى وقف الخسارة.",
    keywords: ["حاسبة حجم الصفقة وإدارة المخاطر", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-al-qimah-al-mustaqbaliyah-li-bitcoin": {
    title: "حاسبة القيمة المستقبلية للبيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "توقع نمو وقيمة محفظتك من البيتكوين على مدى 5 و10 و20 سنة بناءً على معدلات نمو وسيناريوهات صعودية مختلفة.",
    keywords: ["حاسبة القيمة المستقبلية للبيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-mahfazat-al-umlat-al-raqamiyah": {
    title: "حاسبة محفظة العملات الرقمية — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تابع توزيع وتنوع أصولك الرقمية والأرباح والخسائر غير المحققة ومتوسط التكلفة بخصوصية تامة دون ربط محفظتك.",
    keywords: ["حاسبة محفظة العملات الرقمية", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "muhawwil-as-aar-bitcoin-al-mubashir": {
    title: "محول أسعار البيتكوين إلى العملات العالمية — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تحويل فوري مباشر بين البيتكوين والدرهم الإماراتي والريال السعودي والدولار واليورو والعملات الرسمية.",
    keywords: ["محول أسعار البيتكوين إلى العملات العالمية", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "muhawwil-wahdat-bitcoin": {
    title: "محول وحدات البيتكوين والساتوشي — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تحويل مباشر ومتزامن بين وحدات البيتكوin: BTC و mBTC و bits و Satoshi و Finney و Nakamoto.",
    keywords: ["محول وحدات البيتكوين والساتوشي", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "muhawwil-quwwat-al-tadeen-hashrate": {
    title: "محول وحدات قوة الهاش Hashrate — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تحويل فوري بين وحدات طاقة وسرعة التعدين: H/s و KH/s و MH/s و GH/s و TH/s و PH/s و EH/s.",
    keywords: ["محول وحدات قوة الهاش Hashrate", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-rusum-shabakat-bitcoin": {
    title: "حاسبة رسوم شبكة البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تقدير دقيق لرسوم المعاملات (sat/vB) ومستوى ازدحام شبكة البيتكوين في Mempool مع أوقات التأكيد المتوقعة.",
    keywords: ["حاسبة رسوم شبكة البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "mudhaqqiq-unwan-mahfazat-bitcoin": {
    title: "أداة التحقق من عناوين محافظ البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تحقق فوري من صحة وتنسيق عناوين البيتكوين (Legacy و SegWit و Native SegWit و Taproot).",
    keywords: ["أداة التحقق من عناوين محافظ البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "mukhattat-qaws-quzah-bitcoin": {
    title: "مخطط قوس قزح للبيتكوين Rainbow Chart — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "استكشف مستويات تسعير البيتكوين على المدى الطويل وفق نموذج الانحدار اللوغاريتمي لتحديد مناطق الشراء والبيع.",
    keywords: ["مخطط قوس قزح للبيتكوين Rainbow Chart", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-al-hubut-an-aala-qimmah-ath": {
    title: "حاسبة الانخفاض عن أعلى قمة تاريخية ATH — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب نسبة تراجع البيتكوين عن أعلى سعر تاريخي ومقدار الارتفاع المطلوب للعودة إلى القمة السابقة.",
    keywords: ["حاسبة الانخفاض عن أعلى قمة تاريخية ATH", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-takhaddum-al-tadhakhum-bitcoin": {
    title: "حاسبة التحوط ضد التضخم بالبيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "قارن انخفاض القوة الشرائية للعملات الورقية مقابل ندرة البيتكوين ذات المعروض المحدود بـ 21 مليون عملة.",
    keywords: ["حاسبة التحوط ضد التضخم بالبيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-milyonayr-bitcoin": {
    title: "حاسبة المليونير مع البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب كمية البيتكوين التي تحتاج إلى امتلاكها لتصبح مليونيراً عند وصول السعر إلى أهدافك المستقبلية.",
    keywords: ["حاسبة المليونير مع البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-hadaf-takdis-al-satoshi": {
    title: "حاسبة هدف تجميع الساتوشي — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "خطط لجمع مليون ساتوشي أو 1 بيتكوين كامل من خلال خطة تراكمية ومنظمة بمدخرات دورية.",
    keywords: ["حاسبة هدف تجميع الساتوشي", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-as-aar-ma-bad-al-tansif-bitcoin": {
    title: "حاسبة أسعار ما بعد تنصيف البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "توقع السعر المستهدف في الدورات القادمة استناداً إلى مضاعفات الارتفاع في دورات التنصيف التاريخية السابقة.",
    keywords: ["حاسبة أسعار ما بعد تنصيف البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-al-rafi-ah-al-maliyah-wal-arbah-pnl": {
    title: "حاسبة الرافعة المالية والأرباح والخسائر — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب الأرباح والخسائر المتوقعة والهامش المطلوب ورسوم التمويل للصفقات ذات الرافعة من 2x إلى 125x.",
    keywords: ["حاسبة الرافعة المالية والأرباح والخسائر", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-rusum-sarraf-bitcoin-atm": {
    title: "حاسبة رسوم الصراف الآلي للبيتكوين ATM — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "قارن التكاليف والرسوم المرتفعة لأجهزة الصراف الآلي للبيتكوين مع عمولات المنصات الرقمية المعتمدة.",
    keywords: ["حاسبة رسوم الصراف الآلي للبيتكوين ATM", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-al-sharihah-al-mi-awiyah-li-tharwat-bitcoin": {
    title: "حاسبة النسبة المئوية لثروة حاملي البيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "اكتشف ترتيبك ونسبتك المئوية بين جميع حاملي البيتكوين حول العالم بناءً على رصيد محفظتك على الشبكة.",
    keywords: ["حاسبة النسبة المئوية لثروة حاملي البيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-tawseet-al-taklifah-average-down": {
    title: "حاسبة خفض متوسط سعر الشراء — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب متوسط سعر الشراء الجديد بعد التعزيز والشراء عند الهبوط ونقطة التعادل لاستعادة رأس المال.",
    keywords: ["حاسبة خفض متوسط سعر الشراء", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-qaa-al-souq-al-habita-bitcoin": {
    title: "حاسبة قاع السوق الهابطة للبيتكوين — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تقدير القيعان المحتملة ومستويات الدعم للبيتكوين بناءً على نسب التراجع القصوى في الدورات الهابطة السابقة.",
    keywords: ["حاسبة قاع السوق الهابطة للبيتكوين", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "muqaranat-rusum-manassat-al-tadavul": {
    title: "مقارنة رسوم منصات تداول العملات الرقمية — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "مقارنة شاملة لرسوم الصانع (Maker) والآخذ (Taker) عبر أشهر منصات التداول العالمية والإقليمية.",
    keywords: ["مقارنة رسوم منصات تداول العملات الرقمية", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "namudhaj-stock-to-flow-s2f-bitcoin": {
    title: "نموذج Stock-to-Flow للبيتكوين S2F — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "تتبع نموذج S2F الشهير لتسعير البيتكوين بناءً على معدل الإنتاج السنوي والندرة الرياضية.",
    keywords: ["نموذج Stock-to-Flow للبيتكوين S2F", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-al-taqaoud-al-mubakkir-fire-bitcoin": {
    title: "حاسبة التقاعد المبكر والحرية المالية FIRE — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "احسب كمية البيتكوين اللازمة لتحقيق التقاعد المبكر والحرية المالية استناداً إلى قاعدة السحب الآمن 4%.",
    keywords: ["حاسبة التقاعد المبكر والحرية المالية FIRE", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
  "hasibat-ahdaf-jany-al-arbah-take-profit": {
    title: "حاسبة أهداف جني الأرباح Take Profit — أدوات وحاسبات رقمية مجانية | BTCCO",
    description: "خطط لأوامر جني الأرباح المجزأة على مستويات سعرية متعددة واحسب متوسط سعر البيع ونسبة الأرباح المحققة.",
    keywords: ["حاسبة أهداف جني الأرباح Take Profit", "حاسبة بيتكوين", "أدوات الكريبتو", "العملات الرقمية", "BTCCO عربي", "أدوات البيتكوين المجانية"],
  },
};

const fs = require("fs");

const arData = {
  "bitcoin-profit-calculator": {
    arSlug: "hasibat-arbaha-bitcoin",
    nameAr: "حاسبة أرباح البيتكوين",
    descAr: "احسب صافي أرباح وخسائر تداول البيتكوين والعائد على الاستثمار بدقة بعد خصم عمولات ورسوم المنصات بالكامل."
  },
  "bitcoin-dca-calculator": {
    arSlug: "hasibat-dca-bitcoin",
    nameAr: "حاسبة الاستثمار الدوري DCA في البيتكوين",
    descAr: "حاكي استراتيجية الاستثمار بمبالغ دورية ثابتة (DCA) وقارنها بالاستثمار دفعة واحدة بناءً على بيانات بينانس التاريخية."
  },
  "satoshi-converter": {
    arSlug: "muhawwil-satoshi",
    nameAr: "محول الساتوشي إلى عملات",
    descAr: "تحويل فوري ودقيق بين الساتوشي (Satoshi) والبيتكوين (BTC) والدولار والدرهم الإماراتي والريال السعودي والعملات العالمية."
  },
  "fear-greed-index": {
    arSlug: "muashir-al-khawf-wal-tamaa-bitcoin",
    nameAr: "مؤشر الخوف والجشع للبيتكوين",
    descAr: "تحليل مباشر لمشاعر ونفسية سوق العملات المشفرة مع بيانات تاريخية وتحديد مناطق الشراء عند الخوف الشديد."
  },
  "bitcoin-halving-countdown": {
    arSlug: "al-add-al-tanazuli-li-tansif-bitcoin",
    nameAr: "العد التنازلي لتنصيف البيتكوين",
    descAr: "عداد تنازلي مباشر لحدث تنصيف البيتكوين القادم في 2028 ومتابعة ارتفاع البلوك ومكافأة التعدين المنخفضة."
  },
  "mining-profitability-calculator": {
    arSlug: "hasibat-ribhiyat-tadeen-bitcoin",
    nameAr: "حاسبة ربحية تعدين البيتكوين",
    descAr: "احسب صافي أرباح تعدين البيتكوين اليومية وفترة استرداد رأس المال وفقاً لقوة الهاش واستهلاك الكهرباء وتكلفة الكيلوواط."
  },
  "crypto-roi-calculator": {
    arSlug: "hasibat-al-aid-ala-al-istithmar-roi",
    nameAr: "حاسبة العائد على الاستثمار في العملات الرقمية",
    descAr: "احسب النسبة المئوية للعائد على الاستثمار ومضاعف رأس المال والأرباح الصافية بعد خصم عمولات البيع والشراء."
  },
  "crypto-tax-estimator": {
    arSlug: "hasibat-daraib-al-umlat-al-raqamiyah",
    nameAr: "حاسبة ضرائب العملات الرقمية",
    descAr: "تقدير الأرباح الرأسمالية والالتزامات الضريبية لتداولات العملات المشفرة وفق القوانين الإقليمية واستراتيجيات تخفيض الضريبة."
  },
  "what-if-i-bought-bitcoin": {
    arSlug: "madha-law-ishtaraytu-bitcoin",
    nameAr: "ماذا لو اشتريت البيتكوين في الماضي؟",
    descAr: "اكتشف القيمة الحالية لاستثمارك وأرباحك التاريخية إذا كنت قد اشتريت البيتكوين في أي تاريخ منذ عام 2010."
  },
  "crypto-liquidation-calculator": {
    arSlug: "hasibat-sier-al-tasfiyah-crypto",
    nameAr: "حاسبة سعر التصفية في العقود الآجلة",
    descAr: "احسب سعر التصفية الإجبارية لصفقات الشراء (Long) والبيع (Short) بدقة لتجنب خسارة الهامش في التداول بالرافعة المالية."
  },
  "crypto-staking-calculator": {
    arSlug: "hasibat-mukafaat-al-takhzeen-staking",
    nameAr: "حاسبة عوائد التخزين المؤقت Staking",
    descAr: "احسب العائد السنوي البسيط (APR) والمركب (APY) ومكافآت تخزين وتجميد العملات الرقمية بدقة."
  },
  "bitcoin-cagr-calculator": {
    arSlug: "hasibat-cagr-muaddal-al-numuw-al-sanawi-bitcoin",
    nameAr: "حاسبة معدل النمو السنوي المركب CAGR للبيتكوين",
    descAr: "احسب معدل النمو السنوي المركب للبيتكوين عبر فترات زمنية مختلفة وقارنه بأداء الذهب ومؤشر S&P 500."
  },
  "crypto-position-size-calculator": {
    arSlug: "hasibat-hajm-al-safqah-wa-idarat-al-makhatir",
    nameAr: "حاسبة حجم الصفقة وإدارة المخاطر",
    descAr: "حدد الحجم المثالي لصفقتك بناءً على رأس مال محفظتك والنسبة المئوية للمخاطرة المسموح بها ومستوى وقف الخسارة."
  },
  "bitcoin-future-value-calculator": {
    arSlug: "hasibat-al-qimah-al-mustaqbaliyah-li-bitcoin",
    nameAr: "حاسبة القيمة المستقبلية للبيتكوين",
    descAr: "توقع نمو وقيمة محفظتك من البيتكوين على مدى 5 و10 و20 سنة بناءً على معدلات نمو وسيناريوهات صعودية مختلفة."
  },
  "crypto-portfolio-calculator": {
    arSlug: "hasibat-mahfazat-al-umlat-al-raqamiyah",
    nameAr: "حاسبة محفظة العملات الرقمية",
    descAr: "تابع توزيع وتنوع أصولك الرقمية والأرباح والخسائر غير المحققة ومتوسط التكلفة بخصوصية تامة دون ربط محفظتك."
  },
  "bitcoin-currency-converter": {
    arSlug: "muhawwil-as-aar-bitcoin-al-mubashir",
    nameAr: "محول أسعار البيتكوين إلى العملات العالمية",
    descAr: "تحويل فوري مباشر بين البيتكوين والدرهم الإماراتي والريال السعودي والدولار واليورو والعملات الرسمية."
  },
  "crypto-unit-converter": {
    arSlug: "muhawwil-wahdat-bitcoin",
    nameAr: "محول وحدات البيتكوين والساتوشي",
    descAr: "تحويل مباشر ومتزامن بين وحدات البيتكوin: BTC و mBTC و bits و Satoshi و Finney و Nakamoto."
  },
  "hash-rate-converter": {
    arSlug: "muhawwil-quwwat-al-tadeen-hashrate",
    nameAr: "محول وحدات قوة الهاش Hashrate",
    descAr: "تحويل فوري بين وحدات طاقة وسرعة التعدين: H/s و KH/s و MH/s و GH/s و TH/s و PH/s و EH/s."
  },
  "bitcoin-fee-estimator": {
    arSlug: "hasibat-rusum-shabakat-bitcoin",
    nameAr: "حاسبة رسوم شبكة البيتكوين",
    descAr: "تقدير دقيق لرسوم المعاملات (sat/vB) ومستوى ازدحام شبكة البيتكوين في Mempool مع أوقات التأكيد المتوقعة."
  },
  "bitcoin-address-validator": {
    arSlug: "mudhaqqiq-unwan-mahfazat-bitcoin",
    nameAr: "أداة التحقق من عناوين محافظ البيتكوين",
    descAr: "تحقق فوري من صحة وتنسيق عناوين البيتكوين (Legacy و SegWit و Native SegWit و Taproot)."
  },
  "bitcoin-rainbow-chart": {
    arSlug: "mukhattat-qaws-quzah-bitcoin",
    nameAr: "مخطط قوس قزح للبيتكوين Rainbow Chart",
    descAr: "استكشف مستويات تسعير البيتكوين على المدى الطويل وفق نموذج الانحدار اللوغاريتمي لتحديد مناطق الشراء والبيع."
  },
  "bitcoin-ath-calculator": {
    arSlug: "hasibat-al-hubut-an-aala-qimmah-ath",
    nameAr: "حاسبة الانخفاض عن أعلى قمة تاريخية ATH",
    descAr: "احسب نسبة تراجع البيتكوين عن أعلى سعر تاريخي ومقدار الارتفاع المطلوب للعودة إلى القمة السابقة."
  },
  "bitcoin-inflation-calculator": {
    arSlug: "hasibat-takhaddum-al-tadhakhum-bitcoin",
    nameAr: "حاسبة التحوط ضد التضخم بالبيتكوين",
    descAr: "قارن انخفاض القوة الشرائية للعملات الورقية مقابل ندرة البيتكوين ذات المعروض المحدود بـ 21 مليون عملة."
  },
  "bitcoin-millionaire-calculator": {
    arSlug: "hasibat-milyonayr-bitcoin",
    nameAr: "حاسبة المليونير مع البيتكوين",
    descAr: "احسب كمية البيتكوين التي تحتاج إلى امتلاكها لتصبح مليونيراً عند وصول السعر إلى أهدافك المستقبلية."
  },
  "bitcoin-sats-goal-calculator": {
    arSlug: "hasibat-hadaf-takdis-al-satoshi",
    nameAr: "حاسبة هدف تجميع الساتوشي",
    descAr: "خطط لجمع مليون ساتوشي أو 1 بيتكوين كامل من خلال خطة تراكمية ومنظمة بمدخرات دورية."
  },
  "bitcoin-halving-price-calculator": {
    arSlug: "hasibat-as-aar-ma-bad-al-tansif-bitcoin",
    nameAr: "حاسبة أسعار ما بعد تنصيف البيتكوين",
    descAr: "توقع السعر المستهدف في الدورات القادمة استناداً إلى مضاعفات الارتفاع في دورات التنصيف التاريخية السابقة."
  },
  "crypto-leverage-pnl-calculator": {
    arSlug: "hasibat-al-rafi-ah-al-maliyah-wal-arbah-pnl",
    nameAr: "حاسبة الرافعة المالية والأرباح والخسائر",
    descAr: "احسب الأرباح والخسائر المتوقعة والهامش المطلوب ورسوم التمويل للصفقات ذات الرافعة من 2x إلى 125x."
  },
  "bitcoin-atm-fee-calculator": {
    arSlug: "hasibat-rusum-sarraf-bitcoin-atm",
    nameAr: "حاسبة رسوم الصراف الآلي للبيتكوين ATM",
    descAr: "قارن التكاليف والرسوم المرتفعة لأجهزة الصراف الآلي للبيتكوين مع عمولات المنصات الرقمية المعتمدة."
  },
  "bitcoin-wealth-percentile": {
    arSlug: "hasibat-al-sharihah-al-mi-awiyah-li-tharwat-bitcoin",
    nameAr: "حاسبة النسبة المئوية لثروة حاملي البيتكوين",
    descAr: "اكتشف ترتيبك ونسبتك المئوية بين جميع حاملي البيتكوين حول العالم بناءً على رصيد محفظتك على الشبكة."
  },
  "crypto-average-down-calculator": {
    arSlug: "hasibat-tawseet-al-taklifah-average-down",
    nameAr: "حاسبة خفض متوسط سعر الشراء",
    descAr: "احسب متوسط سعر الشراء الجديد بعد التعزيز والشراء عند الهبوط ونقطة التعادل لاستعادة رأس المال."
  },
  "bitcoin-bear-market-calculator": {
    arSlug: "hasibat-qaa-al-souq-al-habita-bitcoin",
    nameAr: "حاسبة قاع السوق الهابطة للبيتكوين",
    descAr: "تقدير القيعان المحتملة ومستويات الدعم للبيتكوين بناءً على نسب التراجع القصوى في الدورات الهابطة السابقة."
  },
  "crypto-exchange-fee-calculator": {
    arSlug: "muqaranat-rusum-manassat-al-tadavul",
    nameAr: "مقارنة رسوم منصات تداول العملات الرقمية",
    descAr: "مقارنة شاملة لرسوم الصانع (Maker) والآخذ (Taker) عبر أشهر منصات التداول العالمية والإقليمية."
  },
  "bitcoin-stock-to-flow": {
    arSlug: "namudhaj-stock-to-flow-s2f-bitcoin",
    nameAr: "نموذج Stock-to-Flow للبيتكوين S2F",
    descAr: "تتبع نموذج S2F الشهير لتسعير البيتكوين بناءً على معدل الإنتاج السنوي والندرة الرياضية."
  },
  "bitcoin-retirement-calculator": {
    arSlug: "hasibat-al-taqaoud-al-mubakkir-fire-bitcoin",
    nameAr: "حاسبة التقاعد المبكر والحرية المالية FIRE",
    descAr: "احسب كمية البيتكوين اللازمة لتحقيق التقاعد المبكر والحرية المالية استناداً إلى قاعدة السحب الآمن 4%."
  },
  "crypto-profit-target-calculator": {
    arSlug: "hasibat-ahdaf-jany-al-arbah-take-profit",
    nameAr: "حاسبة أهداف جني الأرباح Take Profit",
    descAr: "خطط لأوامر جني الأرباح المجزأة على مستويات سعرية متعددة واحسب متوسط سعر البيع ونسبة الأرباح المحققة."
  }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add arSlug, nameAr, descAr, categoryAr to ToolSlugMapping interface
if (!content.includes("arSlug: string;")) {
  content = content.replace(
    "  zhSlug: string;\n",
    "  zhSlug: string;\n  arSlug: string;\n"
  );
  content = content.replace(
    "  nameZh: string;\n",
    "  nameZh: string;\n  nameAr: string;\n"
  );
  content = content.replace(
    "  descZh: string;\n",
    "  descZh: string;\n  descAr: string;\n"
  );
  content = content.replace(
    '  categoryZh: "计算器" | "市场行情" | "换算工具" | "技术分析";\n',
    '  categoryZh: "计算器" | "市场行情" | "换算工具" | "技术分析";\n  categoryAr: "حاسبات" | "السوق والأسعار" | "محولات العملات" | "التحليل الفني";\n'
  );
}

// 2. Add ar fields to each item in SLUG_MAP
const catArMap = {
  calculators: "حاسبات",
  market: "السوق والأسعار",
  converters: "محولات العملات",
  technical: "التحليل الفني"
};

for (const [enSlug, data] of Object.entries(arData)) {
  const marker = `enSlug: "${enSlug}",`;
  const idx = content.indexOf(marker);
  if (idx === -1) {
    console.error(`Marker not found for ${enSlug}`);
    continue;
  }

  const nextObjIdx = content.indexOf("  },", idx);
  if (nextObjIdx === -1) {
    console.error(`Closing not found for ${enSlug}`);
    continue;
  }

  const piece = content.substring(idx, nextObjIdx);
  if (piece.includes("arSlug:")) continue;

  const catMatch = piece.match(/category:\s*"([^"]+)"/);
  const cat = catMatch ? catMatch[1] : "calculators";
  const catAr = catArMap[cat] || "حاسبات";

  const addition = `    arSlug: "${data.arSlug}",\n    nameAr: "${data.nameAr}",\n    descAr: "${data.descAr}",\n    categoryAr: "${catAr}",\n`;
  content = content.substring(0, nextObjIdx) + addition + content.substring(nextObjIdx);
}

// 3. Add getMappingByArSlug
const getMappingByAr = `
export function getMappingByArSlug(arSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.arSlug === arSlug);
}
`;

if (!content.includes("getMappingByArSlug")) {
  content = content.replace(
    "export function getMappingByZhSlug",
    getMappingByAr + "\nexport function getMappingByZhSlug"
  );
}

// 4. Add all 19-way bidirectional URL helpers for Arabic (with 18 existing languages)
const existingLangs = [
  { code: "en", prefix: "/tools/", getSlug: "enSlug", cap: "En" },
  { code: "es", prefix: "/es/herramientas/", getSlug: "esSlug", cap: "Es" },
  { code: "de", prefix: "/de/werkzeuge/", getSlug: "deSlug", cap: "De" },
  { code: "fr", prefix: "/fr/outils/", getSlug: "frSlug", cap: "Fr" },
  { code: "pt", prefix: "/pt/ferramentas/", getSlug: "ptSlug", cap: "Pt" },
  { code: "it", prefix: "/it/strumenti/", getSlug: "itSlug", cap: "It" },
  { code: "nl", prefix: "/nl/tools/", getSlug: "nlSlug", cap: "Nl" },
  { code: "pl", prefix: "/pl/narzedzia/", getSlug: "plSlug", cap: "Pl" },
  { code: "tr", prefix: "/tr/araclar/", getSlug: "trSlug", cap: "Tr" },
  { code: "sv", prefix: "/sv/verktyg/", getSlug: "svSlug", cap: "Sv" },
  { code: "ro", prefix: "/ro/instrumente/", getSlug: "roSlug", cap: "Ro" },
  { code: "id", prefix: "/id/alat/", getSlug: "idSlug", cap: "Id" },
  { code: "ru", prefix: "/ru/instrumenty/", getSlug: "ruSlug", cap: "Ru" },
  { code: "uk", prefix: "/uk/instrumenty/", getSlug: "ukSlug", cap: "Uk" },
  { code: "vi", prefix: "/vi/cong-cu/", getSlug: "viSlug", cap: "Vi" },
  { code: "ja", prefix: "/ja/tsuru/", getSlug: "jaSlug", cap: "Ja" },
  { code: "ko", prefix: "/ko/dogu/", getSlug: "koSlug", cap: "Ko" },
  { code: "zh", prefix: "/zh/gongju/", getSlug: "zhSlug", cap: "Zh" },
];

let helperFns = "\n// --- Arabic (ar) 19-Way Bidirectional URL Helpers ---\n";

for (const other of existingLangs) {
  // getArUrlFor<Other>Slug
  helperFns += `export function getArUrlFor${other.cap}Slug(${other.code}Slug: string): string {
  const m = SLUG_MAP.find((item) => item.${other.getSlug} === ${other.code}Slug);
  return m ? \`/ar/adawat/\${m.arSlug}\` : "/ar/adawat";
}\n\n`;

  // get<Other>UrlForArSlug
  helperFns += `export function get${other.cap}UrlForArSlug(arSlug: string): string {
  const m = SLUG_MAP.find((item) => item.arSlug === arSlug);
  return m ? \`\${"${other.prefix}"}\${m.${other.getSlug}}\` : "${other.prefix.replace(/\/$/, "")}";
}\n\n`;
}

if (!content.includes("getArUrlForEnSlug")) {
  content += helperFns;
}

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated src/lib/slug-map.ts with Arabic metadata and 19-way bidirectional helpers!");

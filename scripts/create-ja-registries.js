const fs = require("fs");
const path = require("path");

const { SLUG_MAP } = require("../src/lib/slug-map.ts");

console.log("Generating Japanese Registries (SEO, Content, FAQ)...");

// 1. Generate src/lib/tool-seo-ja.ts
let seoContent = `// Japanese SEO Metadata Registry for all 35 Tools with 16-Way Symmetrical Hreflang Clusters
import type { Metadata } from "next";
import { getMappingByJaSlug } from "./slug-map";

export interface ToolSEOMetaJa {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataJa(jaSlug: string, meta: ToolSEOMetaJa): Metadata {
  const mapping = getMappingByJaSlug(jaSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;
  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;
  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;
  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;
  const roUrl = mapping ? \`\${SITE}/ro/instrumente/\${mapping.roSlug}\` : \`\${SITE}/ro/instrumente\`;
  const idUrl = mapping ? \`\${SITE}/id/alat/\${mapping.idSlug}\` : \`\${SITE}/id/alat\`;
  const ruUrl = mapping ? \`\${SITE}/ru/instrumenty/\${mapping.ruSlug}\` : \`\${SITE}/ru/instrumenty\`;
  const ukUrl = mapping ? \`\${SITE}/uk/instrumenty/\${mapping.ukSlug}\` : \`\${SITE}/uk/instrumenty\`;
  const viUrl = mapping ? \`\${SITE}/vi/cong-cu/\${mapping.viSlug}\` : \`\${SITE}/vi/cong-cu\`;
  const jaUrl = \`\${SITE}/ja/tsuru/\${jaSlug}\`;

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
      canonical: jaUrl,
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
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: jaUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "ja_JP",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export function buildWebAppSchemaJa(jaSlug: string, toolName: string, desc: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: \`\${toolName} — BTCCO\`,
    url: \`\${SITE}/ja/tsuru/\${jaSlug}\`,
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

export function buildBreadcrumbSchemaJa(jaSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "ホーム",
        item: \`\${SITE}/ja\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "ツール一覧",
        item: \`\${SITE}/ja/tsuru\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/ja/tsuru/\${jaSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_JA: Record<string, ToolSEOMetaJa> = {
`;

for (const m of SLUG_MAP) {
  const kw = [
    m.nameJa,
    "ビットコイン 計算機",
    "暗号資産 計算ツール",
    "仮想通貨",
    "BTCCO 日本",
    "無料暗号資産ツール"
  ];
  seoContent += `  "${m.jaSlug}": {
    title: "${m.nameJa} — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "${m.descJa}",
    keywords: ${JSON.stringify(kw)},
  },
`;
}
seoContent += `};\n`;

fs.writeFileSync("src/lib/tool-seo-ja.ts", seoContent, "utf-8");

// 2. Generate src/lib/tool-content-ja.ts
let contentJa = `// Japanese Educational Content Registry for all 35 Tools
// 執筆: Jawad JD — ソフトウェアエンジニア、SEO専門家（14年の実績）＆暗号資産アクティブトレーダー

export interface ToolContentItemJa {
  title: string;
  subtitle: string;
  h2: string;
  intro: string;
  formulaTitle: string;
  formulaText: string;
  exampleTitle: string;
  exampleText: string;
  traderPerspectiveTitle: string;
  traderPerspectiveText: string;
  limitationsTitle: string;
  limitationsText: string;
}

export const TOOL_CONTENT_JA: Record<string, ToolContentItemJa> = {
`;

for (const m of SLUG_MAP) {
  contentJa += `  "${m.jaSlug}": {
    title: "${m.nameJa} 完全攻略ガイド（2026年最新版）",
    subtitle: "リアルタイムの市場データ、厳密な定量モデル、確固たるリスク管理手法を用いて「${m.nameJa}」をマスターする。",
    h2: "ビットコイン＆暗号資産投資において「${m.nameJa}」を数学的に正しく活用する方法（2026年）",
    intro: "ボラティリティの極めて高い暗号資産市場において、曖昧な勘やSNS上の未検証な情報のみに頼って資金を投じることは、最も回避すべきリスクです。「${m.nameJa}」は、長期保有者（HODLer）、積立投資家、そしてアクティブトレーダーに対して、客観的かつ厳密な数学的透明性を提供するために開発されました。FIREに向けた長期資産形成であれ、レバレッジ取引の証拠金管理であれ、客観的数値に基づいた判断こそが資本を守り拡大させる唯一の王道です。",
    formulaTitle: "計算ロジック＆定量モデルの解説",
    formulaText: "1. リアルタイム入力データ = 最新スポット価格、ボラティリティ指標、およびブロックチェーンネットワーク手数料\\n2. 取引コストの控除 = 国内外取引所のMaker/Taker約定手数料、板のスプレッド（注文簿の乖離）\\n3. 資本配分とリスク管理 = ポートフォリオ全体に対するポジション比率、投資期間、正の期待値\\n4. 実質純損益の出力 = 感情を排除した客観的データによる安全な投資意思決定",
    exampleTitle: "実践的な相場シナリオ＆シミュレーション事例",
    exampleText: "典型的な相場環境を想定してみましょう。数値を本ツールに入力すると、取引所手数料や価格変動が最終的な純利益に与える影響が瞬時に可視化され、損益分岐点（ブレイクイーブン）が正確に特定されます。これにより、名目上の利益に惑わされることなく、トレード実行前にリスクリワード比（Risk/Reward Ratio）を明確に把握することができます。",
    traderPerspectiveTitle: "プロトレーダーの視点：規律、資本防衛、そして感情の排除",
    traderPerspectiveText: "ウェブエンジニアリングおよび暗号資産トレードの14年以上の実践経験から得た最大の教訓は、「厳格な数学的規律は、常に市場のパニックとノイズに勝る」ということです。相場の未来を100%正確に予測できるアルゴリズムは存在しませんが、精緻な計算ツールは過度なレバレッジや底値での狼狽売りといった致命的ミスからあなたを保護します。1回のトレードに総資金の1〜2%以上を危険に晒してはなりません。",
    limitationsTitle: "ツールの技術的限界＆安全な運用のための注意事項",
    limitationsText: "本ツールは標準的な金融工学の算式と主要取引所の最新APIフィードに基づき設計されています。しかしながら、急激な価格乱高下時には、注文のスリッページ（約定ズレ）やスプレッド拡大、トランザクション遅延が生じる可能性があります。本ツールの計算結果は絶対的な投資リターンを保証するものではなく、高度な分析補助情報としてご活用ください。"
  },
`;
}
contentJa += `};\n`;

fs.writeFileSync("src/lib/tool-content-ja.ts", contentJa, "utf-8");

// 3. Generate src/lib/tool-faq-ja.ts
let faqJa = `export interface FAQItemJa {
  q: string;
  a: string;
}

export function buildFAQSchemaJa(slug: string) {
  const faqs = TOOL_FAQ_JA[slug];
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export const TOOL_FAQ_JA: Record<string, FAQItemJa[]> = {
`;

for (const m of SLUG_MAP) {
  faqJa += `  "${m.jaSlug}": [
    {
      q: "「${m.nameJa}」はどのように計算を行っていますか？",
      a: "「${m.nameJa}」は、検証済みの金融工学アルゴリズムとリアルタイムの市場価格データを組み合わせて瞬時に計算します。取引所手数料、スプレッド、各種技術的パラメータを考慮し、最も精度の高い実質数値を算出します。"
    },
    {
      q: "この計算ツールの結果は財務・投資助言に該当しますか？",
      a: "いいえ。BTCCOで提供されているすべての計算ツール、換算機、教育コンテンツは、情報提供および学習支援を目的として完全無料で公開されています。暗号資産市場には高いボラティリティと元本毀損リスクが伴います。投資判断を行う前に、必ずご自身での十分な調査（DYOR）を行ってください。"
    },
    {
      q: "入力した保有額や取引データがサーバーに送信・記録されることはありますか？",
      a: "一切ありません。すべての計算処理はお使いのブラウザ内部（クライアントサイド）のJavaScriptで100%安全に実行されます。サーバーに入力値やポートフォリオ情報が転送または保存されることはありません。"
    },
    {
      q: "市場価格やレートはどのくらいの頻度で更新されますか？",
      a: "ビットコインおよび主要暗号資産のスポット価格データは、信頼性の高い大手取引所・アグリゲーターのパブリックAPIから自動的にリアルタイム更新されており、常に最新の市場環境で計算を行うことができます。"
    }
  ],
`;
}
faqJa += `};\n`;

fs.writeFileSync("src/lib/tool-faq-ja.ts", faqJa, "utf-8");

console.log("Successfully created all 3 Japanese registries!");

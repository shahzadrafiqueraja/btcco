// Japanese SEO Metadata Registry for all 35 Tools with 16-Way Symmetrical Hreflang Clusters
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
  const jaUrl = `${SITE}/ja/tsuru/${jaSlug}`;
  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;
  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;
  const arUrl = mapping ? `${SITE}/ar/adawat/${mapping.arSlug}` : `${SITE}/ar/adawat`;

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
        ko: koUrl,
        zh: zhUrl,
        ar: arUrl,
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
    name: `${toolName} — BTCCO`,
    url: `${SITE}/ja/tsuru/${jaSlug}`,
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
        item: `${SITE}/ja`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "ツール一覧",
        item: `${SITE}/ja/tsuru`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/ja/tsuru/${jaSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_JA: Record<string, ToolSEOMetaJa> = {
  "bitcoin-rieki-keisanki": {
    title: "ビットコイン利益計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "取引所手数料、スプレッド、購入・売却価格を考慮したビットコインの純利益、損益（PnL）、投資収益率（ROI）を正確に計算。",
    keywords: ["ビットコイン利益計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-dca-tsumitate-keisanki": {
    title: "ビットコインDCA積立計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "過去の公式価格データに基づき、ビットコインの定期定額積立（ドルコスト平均法）の実績と一括投資との比較をシミュレーション。",
    keywords: ["ビットコインDCA積立計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "satoshi-jpy-hankan-keisanki": {
    title: "Satoshi・日本円（JPY）換算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "Satoshi（サトシ）、BTC、米ドル（USD）、日本円（JPY）をリアルタイムの市場レートで瞬時に相互換算。",
    keywords: ["Satoshi・日本円（JPY）換算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-kyoufu-gouyoku-shisuu": {
    title: "ビットコイン恐怖・強欲指数 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "暗号資産市場の心理状態（センチメント）を0〜100で測定。30日間の推移履歴と歴史的な買い場シグナルを表示。",
    keywords: ["ビットコイン恐怖・強欲指数","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-hangenki-kauntodaun": {
    title: "ビットコイン半減期カウントダウン — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "2028年の第5回ビットコイン半減期までの残り日数、推定ブロック高、マイニング報酬減少のリアルタイムカウントダウン。",
    keywords: ["ビットコイン半減期カウントダウン","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-mainingu-shuueki-keisanki": {
    title: "ビットコインマイニング収益性計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "ハッシュレート、消費電力、電気料金（円/kWh）、ASIC機器費用から採掘収益と損益分岐点を正確に試算。",
    keywords: ["ビットコインマイニング収益性計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-roi-keisanki": {
    title: "暗号資産ROI（投資収益率）計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "売買手数料を差し引いた実質投資収益率（ROI）、資本倍率、純利益を瞬時に算出するトレーダー向け計算ツール。",
    keywords: ["暗号資産ROI（投資収益率）計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-zeikin-keisanki": {
    title: "暗号資産・仮想通貨税金計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "暗号資産の売買、交換で発生する確定申告用の雑所得および譲渡益税の概算額をシミュレーション。",
    keywords: ["暗号資産・仮想通貨税金計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "moshimo-ano-toki-bitcoin-o-kattara": {
    title: "もしも過去にビットコインを買っていたら？ — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "2011年〜2024年の過去の任意の時期にビットコインを購入していた場合の現在の保有資産価値と驚異的なリターンを検証。",
    keywords: ["もしも過去にビットコインを買っていたら？","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-rosukatto-seisan-kakaku-keisanki": {
    title: "暗号資産ロスカット・清算価格計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "レバレッジ取引におけるロング・ショートポジションの強制清算価格（ロスカットライン）と安全マージンを計算。",
    keywords: ["暗号資産ロスカット・清算価格計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-suteekingu-rimawari-keisanki": {
    title: "暗号資産ステーキング利回り（APY/APR）計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "単利（APR）と複利（APY）、再投資頻度、バリデータ手数料を反映した実質ステーキング報酬を試算。",
    keywords: ["暗号資産ステーキング利回り（APY/APR）計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-cagr-nenkan-fukuri-keisanki": {
    title: "ビットコインCAGR（年平均成長率）計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "ビットコインの保有期間に応じた年平均複利成長率（CAGR）を算出し、金（ゴールド）やS&P 500と比較。",
    keywords: ["ビットコインCAGR（年平均成長率）計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-pojishon-saizu-kigyo-keisanki": {
    title: "暗号資産ポジションサイズ＆リスク管理計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "総資金に対する許容リスク率（1〜2%）と損切り幅（ストップロス）から最適なロット・ポジション規模を算出。",
    keywords: ["暗号資産ポジションサイズ＆リスク管理計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-shourai-kachi-keisanki": {
    title: "ビットコイン将来価値予測計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "年次成長率シナリオに基づいて、5年後、10年後、20年後のビットコイン保有価値の複利拡大をシミュレーション。",
    keywords: ["ビットコイン将来価値予測計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-pootoforio-keisanki": {
    title: "暗号資産ポートフォリオ配分計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "ウォレット接続不要でポートフォリオの保有比率、平均取得単価、未実現損益（含み損益）を安全に一元把握。",
    keywords: ["暗号資産ポートフォリオ配分計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-jpy-tsuuka-hankan-keisanki": {
    title: "ビットコイン法定通貨換算機（BTC/JPY） — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "ビットコインと日本円（JPY）、米ドル（USD）、ユーロ（EUR）などの主要法定通貨を最新価格で双方向換算。",
    keywords: ["ビットコイン法定通貨換算機（BTC/JPY）","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-tani-hankan-keisanki": {
    title: "ビットコイン単位換算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "BTC、mBTC、bits、Satoshi、Finney、Nakamotoなど、すべてのビットコイン単位をリアルタイム完全同期で換算。",
    keywords: ["ビットコイン単位換算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "mainingu-hasshureeto-hankan-keisanki": {
    title: "マイニングハッシュレート換算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "マイニング採掘速度単位（H/s、KH/s、MH/s、GH/s、TH/s、PH/s、EH/s）を相互変換。",
    keywords: ["マイニングハッシュレート換算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-soukin-tesuuryou-keisanki": {
    title: "ビットコイン送金手数料（Gas/Fee）見積もり — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "Mempoolの最新混雑状況から推奨sat/vBレートと米ドル・日本円換算手数料を優先度別にリアルタイム予測。",
    keywords: ["ビットコイン送金手数料（Gas/Fee）見積もり","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-adoresu-kenshou-tsuru": {
    title: "ビットコインアドレス検証ツール — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "Legacy（1...）、SegWit（3...）、Native SegWit（bc1q...）、Taproot（bc1p...）各フォーマットの有効性とチェックサムを瞬時に検証。",
    keywords: ["ビットコインアドレス検証ツール","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-reinboo-chaato": {
    title: "ビットコイン・レインボーチャート — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "長期対数回帰モデル（Rainbow Chart）を用いて、ビットコインの歴史的バブル期と絶好の蓄積ゾーンを視覚的に評価。",
    keywords: ["ビットコイン・レインボーチャート","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-ath-saikoune-keisanki": {
    title: "ビットコイン史上最高値（ATH）下落率計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "過去最高値（ATH）からの下落率（ドローダウン）と、新高値更新までに必要な回復上昇率を算出。",
    keywords: ["ビットコイン史上最高値（ATH）下落率計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-infure-koubairyoku-keisanki": {
    title: "ビットコインインフレ・購買力防衛計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "法定通貨のインフレーションによる購買力低下と、ビットコインのプログラムされた供給減との長期的防衛効果を比較。",
    keywords: ["ビットコインインフレ・購買力防衛計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-okuribito-mireniamu-keisanki": {
    title: "ビットコイン億り人（ミリオネア）計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "将来の目標価格（5000万円、1億円、100万ドル等）で純資産1億円・100万ドルを達成するために必要なBTC保有量を逆算。",
    keywords: ["ビットコイン億り人（ミリオネア）計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "satoshi-mokuhyou-tsumitate-keisanki": {
    title: "Satoshi蓄積目標（Stacking Sats）計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "100万Satoshi、1000万Satoshi、あるいは1 BTC到達に必要な定期購入金額と達成期間を計画・算出。",
    keywords: ["Satoshi蓄積目標（Stacking Sats）計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-hangenki-go-kakaku-keisanki": {
    title: "ビットコイン半減期後価格予測計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "過去の半減期サイクル（2012、2016、2020、2024）の上昇倍率に基づき、次回半減期後の潜在価格を試算。",
    keywords: ["ビットコイン半減期後価格予測計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-rebarejji-pnl-keisanki": {
    title: "暗号資産レバレッジ＆PnL計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "先物・証拠金取引（2倍〜125倍）における必要証拠金、損益（PnL）、およびファンディングレート影響を試算。",
    keywords: ["暗号資産レバレッジ＆PnL計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-atm-tesuuryou-keisanki": {
    title: "ビットコインATM手数料計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "物理ビットコインATM利用時に発生するスプレッド、運営者手数料、実勢取引所価格との隠れコスト差を可視化。",
    keywords: ["ビットコインATM手数料計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-shisan-paasentairu-jun-i-keisanki": {
    title: "ビットコイン資産階層・保有順位計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "オンチェーンデータに基づき、あなたのBTC保有量が世界中の全ビットコインホルダーの中で上位何%に位置するかを判定。",
    keywords: ["ビットコイン資産階層・保有順位計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-nankai-heikin-shutoku-tanka-keisanki": {
    title: "暗号資産ナンピン・平均取得単価計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "下落相場での追加購入（ナンピン買い）による新平均取得価格と損益分岐点（ブレイクイーブン）を正確に試算。",
    keywords: ["暗号資産ナンピン・平均取得単価計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-beaa-maaketto-sokone-keisanki": {
    title: "ビットコイン弱気相場・底値予測計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "過去の歴史的ドローダウン（-84%、-77%等）を分析し、サイクルの底値支持線（サポートライン）を予測。",
    keywords: ["ビットコイン弱気相場・底値予測計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-torihikijo-tesuuryou-hikaku": {
    title: "暗号資産取引所手数料比較ツール — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "国内外の主要暗号資産取引所におけるMaker（指値）およびTaker（成行）手数料を瞬時に横断比較。",
    keywords: ["暗号資産取引所手数料比較ツール","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-stock-to-flow-s2f-moderu": {
    title: "ビットコインStock-to-Flow（S2F）モデル — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "PlanBが考案した希少性指標Stock-to-Flowモデルに基づくビットコインの長期理論価格バンドを追跡・検証。",
    keywords: ["ビットコインStock-to-Flow（S2F）モデル","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "bitcoin-taishoku-fire-keisanki": {
    title: "ビットコインリタイア＆FIRE計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "トリニティ・スタディの4%ルールとビットコイン成長モデルを組み合わせ、早期退職（FIRE）に必要な目標資産額を試算。",
    keywords: ["ビットコインリタイア＆FIRE計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
  "angoushisan-ribaku-mokuhyou-keisanki": {
    title: "暗号資産利確目標（テイクプロフィット）計算機 — 無料オンライン暗号資産計算ツール | BTCCO",
    description: "複数段階での分割利確（ラダーエグジット）における平均売却単価と確定総利益をシミュレーション。",
    keywords: ["暗号資産利確目標（テイクプロフィット）計算機","ビットコイン 計算機","暗号資産 計算ツール","仮想通貨","BTCCO 日本","無料暗号資産ツール"],
  },
};

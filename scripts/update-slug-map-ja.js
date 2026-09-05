const fs = require("fs");

const jaData = {
  "bitcoin-profit-calculator": { jaSlug: "bitcoin-rieki-keisanki", nameJa: "ビットコイン利益計算機", descJa: "取引所手数料、スプレッド、購入・売却価格を考慮したビットコインの純利益、損益（PnL）、投資収益率（ROI）を正確に計算。" },
  "bitcoin-dca-calculator": { jaSlug: "bitcoin-dca-tsumitate-keisanki", nameJa: "ビットコインDCA積立計算機", descJa: "過去の公式価格データに基づき、ビットコインの定期定額積立（ドルコスト平均法）の実績と一括投資との比較をシミュレーション。" },
  "satoshi-converter": { jaSlug: "satoshi-jpy-hankan-keisanki", nameJa: "Satoshi・日本円（JPY）換算機", descJa: "Satoshi（サトシ）、BTC、米ドル（USD）、日本円（JPY）をリアルタイムの市場レートで瞬時に相互換算。" },
  "fear-greed-index": { jaSlug: "bitcoin-kyoufu-gouyoku-shisuu", nameJa: "ビットコイン恐怖・強欲指数", descJa: "暗号資産市場の心理状態（センチメント）を0〜100で測定。30日間の推移履歴と歴史的な買い場シグナルを表示。" },
  "bitcoin-halving-countdown": { jaSlug: "bitcoin-hangenki-kauntodaun", nameJa: "ビットコイン半減期カウントダウン", descJa: "2028年の第5回ビットコイン半減期までの残り日数、推定ブロック高、マイニング報酬減少のリアルタイムカウントダウン。" },
  "mining-profitability-calculator": { jaSlug: "bitcoin-mainingu-shuueki-keisanki", nameJa: "ビットコインマイニング収益性計算機", descJa: "ハッシュレート、消費電力、電気料金（円/kWh）、ASIC機器費用から採掘収益と損益分岐点を正確に試算。" },
  "crypto-roi-calculator": { jaSlug: "angoushisan-roi-keisanki", nameJa: "暗号資産ROI（投資収益率）計算機", descJa: "売買手数料を差し引いた実質投資収益率（ROI）、資本倍率、純利益を瞬時に算出するトレーダー向け計算ツール。" },
  "crypto-tax-estimator": { jaSlug: "angoushisan-zeikin-keisanki", nameJa: "暗号資産・仮想通貨税金計算機", descJa: "暗号資産の売買、交換で発生する確定申告用の雑所得および譲渡益税の概算額をシミュレーション。" },
  "crypto-liquidation-calculator": { jaSlug: "angoushisan-rosukatto-seisan-kakaku-keisanki", nameJa: "暗号資産ロスカット・清算価格計算機", descJa: "レバレッジ取引におけるロング・ショートポジションの強制清算価格（ロスカットライン）と安全マージンを計算。" },
  "what-if-i-bought-bitcoin": { jaSlug: "moshimo-ano-toki-bitcoin-o-kattara", nameJa: "もしも過去にビットコインを買っていたら？", descJa: "2011年〜2024年の過去の任意の時期にビットコインを購入していた場合の現在の保有資産価値と驚異的なリターンを検証。" },
  "crypto-leverage-pnl-calculator": { jaSlug: "angoushisan-rebarejji-pnl-keisanki", nameJa: "暗号資産レバレッジ＆PnL計算機", descJa: "先物・証拠金取引（2倍〜125倍）における必要証拠金、損益（PnL）、およびファンディングレート影響を試算。" },
  "bitcoin-cagr-calculator": { jaSlug: "bitcoin-cagr-nenkan-fukuri-keisanki", nameJa: "ビットコインCAGR（年平均成長率）計算機", descJa: "ビットコインの保有期間に応じた年平均複利成長率（CAGR）を算出し、金（ゴールド）やS&P 500と比較。" },
  "bitcoin-future-value-calculator": { jaSlug: "bitcoin-shourai-kachi-keisanki", nameJa: "ビットコイン将来価値予測計算機", descJa: "年次成長率シナリオに基づいて、5年後、10年後、20年後のビットコイン保有価値の複利拡大をシミュレーション。" },
  "crypto-portfolio-calculator": { jaSlug: "angoushisan-pootoforio-keisanki", nameJa: "暗号資産ポートフォリオ配分計算機", descJa: "ウォレット接続不要でポートフォリオの保有比率、平均取得単価、未実現損益（含み損益）を安全に一元把握。" },
  "bitcoin-currency-converter": { jaSlug: "bitcoin-jpy-tsuuka-hankan-keisanki", nameJa: "ビットコイン法定通貨換算機（BTC/JPY）", descJa: "ビットコインと日本円（JPY）、米ドル（USD）、ユーロ（EUR）などの主要法定通貨を最新価格で双方向換算。" },
  "crypto-unit-converter": { jaSlug: "bitcoin-tani-hankan-keisanki", nameJa: "ビットコイン単位換算機", descJa: "BTC、mBTC、bits、Satoshi、Finney、Nakamotoなど、すべてのビットコイン単位をリアルタイム完全同期で換算。" },
  "hash-rate-converter": { jaSlug: "mainingu-hasshureeto-hankan-keisanki", nameJa: "マイニングハッシュレート換算機", descJa: "マイニング採掘速度単位（H/s、KH/s、MH/s、GH/s、TH/s、PH/s、EH/s）を相互変換。" },
  "bitcoin-fee-estimator": { jaSlug: "bitcoin-soukin-tesuuryou-keisanki", nameJa: "ビットコイン送金手数料（Gas/Fee）見積もり", descJa: "Mempoolの最新混雑状況から推奨sat/vBレートと米ドル・日本円換算手数料を優先度別にリアルタイム予測。" },
  "bitcoin-address-validator": { jaSlug: "bitcoin-adoresu-kenshou-tsuru", nameJa: "ビットコインアドレス検証ツール", descJa: "Legacy（1...）、SegWit（3...）、Native SegWit（bc1q...）、Taproot（bc1p...）各フォーマットの有効性とチェックサムを瞬時に検証。" },
  "bitcoin-rainbow-chart": { jaSlug: "bitcoin-reinboo-chaato", nameJa: "ビットコイン・レインボーチャート", descJa: "長期対数回帰モデル（Rainbow Chart）を用いて、ビットコインの歴史的バブル期と絶好の蓄積ゾーンを視覚的に評価。" },
  "bitcoin-ath-calculator": { jaSlug: "bitcoin-ath-saikoune-keisanki", nameJa: "ビットコイン史上最高値（ATH）下落率計算機", descJa: "過去最高値（ATH）からの下落率（ドローダウン）と、新高値更新までに必要な回復上昇率を算出。" },
  "bitcoin-inflation-calculator": { jaSlug: "bitcoin-infure-koubairyoku-keisanki", nameJa: "ビットコインインフレ・購買力防衛計算機", descJa: "法定通貨のインフレーションによる購買力低下と、ビットコインのプログラムされた供給減との長期的防衛効果を比較。" },
  "bitcoin-millionaire-calculator": { jaSlug: "bitcoin-okuribito-mireniamu-keisanki", nameJa: "ビットコイン億り人（ミリオネア）計算機", descJa: "将来の目標価格（5000万円、1億円、100万ドル等）で純資産1億円・100万ドルを達成するために必要なBTC保有量を逆算。" },
  "bitcoin-sats-goal-calculator": { jaSlug: "satoshi-mokuhyou-tsumitate-keisanki", nameJa: "Satoshi蓄積目標（Stacking Sats）計算機", descJa: "100万Satoshi、1000万Satoshi、あるいは1 BTC到達に必要な定期購入金額と達成期間を計画・算出。" },
  "crypto-average-down-calculator": { jaSlug: "angoushisan-nankai-heikin-shutoku-tanka-keisanki", nameJa: "暗号資産ナンピン・平均取得単価計算機", descJa: "下落相場での追加購入（ナンピン買い）による新平均取得価格と損益分岐点（ブレイクイーブン）を正確に試算。" },
  "crypto-position-size-calculator": { jaSlug: "angoushisan-pojishon-saizu-kigyo-keisanki", nameJa: "暗号資産ポジションサイズ＆リスク管理計算機", descJa: "総資金に対する許容リスク率（1〜2%）と損切り幅（ストップロス）から最適なロット・ポジション規模を算出。" },
  "crypto-profit-target-calculator": { jaSlug: "angoushisan-ribaku-mokuhyou-keisanki", nameJa: "暗号資産利確目標（テイクプロフィット）計算機", descJa: "複数段階での分割利確（ラダーエグジット）における平均売却単価と確定総利益をシミュレーション。" },
  "crypto-exchange-fee-calculator": { jaSlug: "angoushisan-torihikijo-tesuuryou-hikaku", nameJa: "暗号資産取引所手数料比較ツール", descJa: "国内外の主要暗号資産取引所におけるMaker（指値）およびTaker（成行）手数料を瞬時に横断比較。" },
  "bitcoin-stock-to-flow": { jaSlug: "bitcoin-stock-to-flow-s2f-moderu", nameJa: "ビットコインStock-to-Flow（S2F）モデル", descJa: "PlanBが考案した希少性指標Stock-to-Flowモデルに基づくビットコインの長期理論価格バンドを追跡・検証。" },
  "crypto-staking-calculator": { jaSlug: "angoushisan-suteekingu-rimawari-keisanki", nameJa: "暗号資産ステーキング利回り（APY/APR）計算機", descJa: "単利（APR）と複利（APY）、再投資頻度、バリデータ手数料を反映した実質ステーキング報酬を試算。" },
  "bitcoin-atm-fee-calculator": { jaSlug: "bitcoin-atm-tesuuryou-keisanki", nameJa: "ビットコインATM手数料計算機", descJa: "物理ビットコインATM利用時に発生するスプレッド、運営者手数料、実勢取引所価格との隠れコスト差を可視化。" },
  "bitcoin-bear-market-calculator": { jaSlug: "bitcoin-beaa-maaketto-sokone-keisanki", nameJa: "ビットコイン弱気相場・底値予測計算機", descJa: "過去の歴史的ドローダウン（-84%、-77%等）を分析し、サイクルの底値支持線（サポートライン）を予測。" },
  "bitcoin-halving-price-calculator": { jaSlug: "bitcoin-hangenki-go-kakaku-keisanki", nameJa: "ビットコイン半減期後価格予測計算機", descJa: "過去の半減期サイクル（2012、2016、2020、2024）の上昇倍率に基づき、次回半減期後の潜在価格を試算。" },
  "bitcoin-wealth-percentile": { jaSlug: "bitcoin-shisan-paasentairu-jun-i-keisanki", nameJa: "ビットコイン資産階層・保有順位計算機", descJa: "オンチェーンデータに基づき、あなたのBTC保有量が世界中の全ビットコインホルダーの中で上位何%に位置するかを判定。" },
  "bitcoin-retirement-calculator": { jaSlug: "bitcoin-taishoku-fire-keisanki", nameJa: "ビットコインリタイア＆FIRE計算機", descJa: "トリニティ・スタディの4%ルールとビットコイン成長モデルを組み合わせ、早期退職（FIRE）に必要な目標資産額を試算。" }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add jaSlug, nameJa, descJa, categoryJa to ToolSlugMapping interface
content = content.replace(
  "  viSlug: string;\n",
  "  viSlug: string;\n  jaSlug: string;\n"
);
content = content.replace(
  "  nameVi: string;\n",
  "  nameVi: string;\n  nameJa: string;\n"
);
content = content.replace(
  "  descVi: string;\n",
  "  descVi: string;\n  descJa: string;\n"
);
content = content.replace(
  '  categoryVi: "Máy tính" | "Thị trường" | "Bộ chuyển đổi" | "Kỹ thuật";\n',
  '  categoryVi: "Máy tính" | "Thị trường" | "Bộ chuyển đổi" | "Kỹ thuật";\n  categoryJa: "計算ツール" | "市場指標" | "換算ツール" | "テクニカル";\n'
);

// 2. Add ja fields to each item in SLUG_MAP
const catJaMap = {
  calculators: "計算ツール",
  market: "市場指標",
  converters: "換算ツール",
  technical: "テクニカル"
};

for (const [enSlug, data] of Object.entries(jaData)) {
  const marker = `enSlug: "${enSlug}",`;
  const idx = content.indexOf(marker);
  if (idx === -1) {
    console.error(`Could not find marker for ${enSlug}`);
    continue;
  }

  const nextMarker = content.indexOf("enSlug:", idx + marker.length);
  const itemSnippet = content.substring(idx, nextMarker !== -1 ? nextMarker : idx + 4000);

  const viSlugMatch = itemSnippet.match(/viSlug: "[^"]+",\n/);
  if (viSlugMatch) {
    content = content.replace(
      viSlugMatch[0],
      `${viSlugMatch[0]}    jaSlug: "${data.jaSlug}",\n`
    );
  }

  const nameViMatch = itemSnippet.match(/nameVi: "[^"]+",\n/);
  if (nameViMatch) {
    content = content.replace(
      nameViMatch[0],
      `${nameViMatch[0]}    nameJa: "${data.nameJa}",\n`
    );
  }

  const descViMatch = itemSnippet.match(/descVi: "[^"]+",\n/);
  if (descViMatch) {
    content = content.replace(
      descViMatch[0],
      `${descViMatch[0]}    descJa: "${data.descJa}",\n`
    );
  }

  const catViMatch = itemSnippet.match(/categoryVi: "[^"]+",\n/);
  if (catViMatch) {
    const origCatMatch = itemSnippet.match(/category: "(calculators|market|converters|technical)"/);
    const catJa = catJaMap[origCatMatch ? origCatMatch[1] : "calculators"];
    content = content.replace(
      catViMatch[0],
      `${catViMatch[0]}    categoryJa: "${catJa}",\n`
    );
  }
}

// 3. Add getMappingByJaSlug and 16-way helpers
const langs = [
  { code: "en", base: "/tools", slugKey: "enSlug" },
  { code: "es", base: "/es/herramientas", slugKey: "esSlug" },
  { code: "de", base: "/de/werkzeuge", slugKey: "deSlug" },
  { code: "fr", base: "/fr/outils", slugKey: "frSlug" },
  { code: "pt", base: "/pt/ferramentas", slugKey: "ptSlug" },
  { code: "it", base: "/it/strumenti", slugKey: "itSlug" },
  { code: "nl", base: "/nl/tools", slugKey: "nlSlug" },
  { code: "pl", base: "/pl/narzedzia", slugKey: "plSlug" },
  { code: "tr", base: "/tr/araclar", slugKey: "trSlug" },
  { code: "sv", base: "/sv/verktyg", slugKey: "svSlug" },
  { code: "ro", base: "/ro/instrumente", slugKey: "roSlug" },
  { code: "id", base: "/id/alat", slugKey: "idSlug" },
  { code: "ru", base: "/ru/instrumenty", slugKey: "ruSlug" },
  { code: "uk", base: "/uk/instrumenty", slugKey: "ukSlug" },
  { code: "vi", base: "/vi/cong-cu", slugKey: "viSlug" }
];

let helpersCode = `
export function getMappingByJaSlug(jaSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.jaSlug === jaSlug);
}
`;

for (const lang of langs) {
  const capitalized = lang.code.charAt(0).toUpperCase() + lang.code.slice(1);
  helpersCode += `
export function getJaUrlFor${capitalized}Slug(${lang.code}Slug: string): string {
  const m = getMappingBy${capitalized}Slug(${lang.code}Slug);
  return m ? \`/ja/tsuru/\${m.jaSlug}\` : "/ja/tsuru";
}
`;
}

for (const lang of langs) {
  const capitalized = lang.code.charAt(0).toUpperCase() + lang.code.slice(1);
  helpersCode += `
export function get${capitalized}UrlForJaSlug(jaSlug: string): string {
  const m = getMappingByJaSlug(jaSlug);
  return m ? \`${lang.base}/\${m.${lang.slugKey}}\` : "${lang.base}";
}
`;
}

content += helpersCode;

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated src/lib/slug-map.ts with Japanese mapping and 16-way helpers!");

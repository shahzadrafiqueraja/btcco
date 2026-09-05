const fs = require("fs");
const path = require("path");

// Load SLUG_MAP
const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

console.log(`Generating 35 Japanese tool pages & clients with 100% Zero-Leak and SSR separation...`);

const jaTranslations = [
  // Navigation & Links
  [/\/es\/herramientas/g, "/ja/tsuru"],
  [/\/es\/sobre-nosotros/g, "/ja/watashitachi-ni-tsuite"],
  [/\/es\/privacidad/g, "/ja/puraibasi-porisi"],
  [/\/es\/terminos/g, "/ja/riyou-kiyaku"],
  [/"es-ES"/g, '"ja-JP"'],

  // Full multi-word sentences and blocks
  [/GANANCIA NETA TOTAL/g, "差引純利益（トータル）"],
  [/PÉRDIDA NETA TOTAL/g, "差引純損失（トータル）"],
  [/Rendimiento real de tu estrategia DCA utilizando <strong style={{ color: "var\(--foreground\)" }}>precios históricos oficiales de Binance<\/strong> \(sin simulaciones inventadas\)\. Compara DCA contra inversión única, analiza el gráfico interactivo y exporta tus compras en CSV\./g,
   'Binance公式の<strong style={{ color: "var(--foreground)" }}>過去実績価格データ</strong>に基づくDCA（積立投資）の実績シミュレーションです。一括投資との比較、推移チャート分析、購入履歴のCSVエクスポートが可能です。'],
  [/✅ El DCA superó a la inversión única por \$/g, "✅ 積立DCAが一括投資を上回りました：+$"],
  [/USD gracias a la acumulación disciplinada durante las caídas de precio\./g, "USD（価格下落時に規律ある買い増しを行った効果）"],
  [/📊 La inversión única superó al DCA por \$/g, "📊 一括投資が積立DCAを上回りました：+$"],
  [/USD debido a un ciclo alcista continuo que premió entrar con todo el capital el primer día\./g, "USD（初日に全額を投入したことによる継続的な上昇相場の享受）"],
  [/Usar como precio de venta/g, "売却価格に設定"],
  [/PRECIO ACTUAL vs PUNTO DE EQUILIBRIO/g, "現在価格 vs 損益分岐点"],
  [/Punto de equilibrio:/g, "損益分岐点:"],
  [/Datos de Entrada/g, "入力パラメータ"],
  [/Valor total al vender:/g, "売却時想定受取額:"],
  [/Precio de equilibrio:/g, "損益分岐価格:"],
  [/Gráfico de Crecimiento del Portafolio/g, "ポートフォリオ資産推移チャート"],
  [/Monto por Compra \(\$ USD\)/g, "1回あたりの購入額 ($ USD)"],
  [/Precio BTC en Vivo:/g, "BTCリアルタイム価格:"],
  [/\(cotización real vía Binance\)/g, "(Binanceリアルタイムレート)"],
  [/Obteniendo precios reales de Binance…/g, "Binanceから最新価格を取得中…"],
  [/Consultando precio…/g, "価格を確認中…"],
  [/Precio Medio de Compra/g, "平均取得単価"],
  [/Historial de Compras/g, "積立購入履歴"],
  [/compras\)/g, "回購入)"],
  [/compras ↓/g, "件を表示 ↓"],
  [/Mostrar menos ↑/g, "折りたたむ ↑"],
  [/Mostrar todas las/g, "すべて表示"],
  [/Cargando sentimiento del mercado…/g, "市場心理データを読み込み中…"],
  [/Calculadora de Rentabilidad de Minería de Bitcoin/g, "ビットコインマイニング収益計算機"],
  [/Calcula tus beneficios reales de minería de Bitcoin en tiempo real con cotización en vivo, dificultad actual \(.*?\) y recompensa por bloque \(.*? BTC\)\./g,
   "最新のBTC価格、採掘難易度（Difficulty）、ブロック報酬に基づき、電気代を差し引いたマイニング純利益をリアルタイムに計算します。"],
  [/Equipos de Minería Predefinidos/g, "主要ASICマイナーのプリセット"],
  [/Calculadora de Rentabilidad/g, "収益計算機"],
  [/Análisis de Punto de Equilibrio/g, "損益分岐点（Break-Even）分析"],
  [/Análisis de Break-Even/g, "損益分岐点分析"],
  [/Costo del Equipo \(\$ USD\) — para ROI/g, "マイニング機器代金 ($ USD) — ROI算出用"],
  [/'No rentable'/g, "'利益なし（赤字）'"],
  [/'Sin costo de equipo'/g, "'機器代金なし'"],
  [/Precio Actual de Bitcoin/g, "ビットコイン現在価格"],
  [/Margen de Seguridad/g, "安全マージン"],
  [/El <strong style={{ color: 'var\(--foreground\)' }}>precio de equilibrio eléctrico<\/strong> es el valor mínimo al que debe cotizar BTC para que los ingresos por minado cubran exactamente los costos de electricidad\./g,
   "<strong style={{ color: 'var(--foreground)' }}>電気代損益分岐価格</strong>とは、マイニングによる採掘報酬が電気代コストをちょうど上回るために必要なBTCの最低価格です。"],
  [/<strong>Advertencia:<\/strong> Bitcoin necesita cotizar al menos a \$\{fmt\(breakEvenPrice\)\} para cubrir el costo eléctrico\. Considera buscar una tarifa energética más económica o un equipo minero más eficiente\./g,
   "<strong>警告:</strong> 電気代を回収するためにはBTC価格が最低でも${fmt(breakEvenPrice)}以上である必要があります。より安価な電力契約への切り替えや高効率なASICの導入をご検討ください。"],
  [/Escenarios de Precio \(según tu inversión\)/g, "価格別シナリオ分析（投資額ベース）"],
  [/Período de Tenencia/g, "保有期間"],
  [/País \/ Tasa de Impuesto/g, "国 / 税率区分"],
  [/Estimación de Impuestos/g, "想定税額の試算"],
  [/Base de Costo \(Compra\)/g, "取得原価（購入総額）"],
  [/Beneficio Neto Después de Impuestos/g, "税引後手取り純利益"],
  [/Capital Restante \(Después de Impuestos\)/g, "税引後手取り資産額"],
  [/Tasas de Impuestos Cripto por País/g, "主要国の暗号資産税率の目安"],
  [/de ganancia/g, "の利益"],
  [/Calcula tu precio exacto de liquidación en futuros y margen antes de abrir una operación\. Herramienta esencial de gestión de riesgo\./g,
   "レバレッジ取引や信用取引におけるロスカット（強制清算）価格をエントリー前に正確に計算。リスク管理に不可欠な必須ツールです。"],
  [/% del Saldo en Riesgo/g, "% 口座リスク許容度"],
  [/Tu precio de entrada/g, "エントリー価格"],
  [/Precio Actual \/ de Entrada \(\$ USD\)/g, "現在価格 / エントリー価格 ($ USD)"],
  [/según Niveles de Apalancamiento/g, "レバレッジ倍率別ロスカット価格"],
  [/Saldo de la Cuenta \(\$ USD\)/g, "口座残高 ($ USD)"],
  [/Saldo de la Cuenta/g, "口座残高"],
  [/Tamaño de Posición Recomendado/g, "推奨ポジションサイズ"],
  [/Tamaño de Posición según Niveles de Riesgo \(\$\{account\.toLocaleString\(\)\} account\)/g, "許容リスク別ポジションサイズ（口座残高 $${account.toLocaleString()}）"],
  [/Tamaño de Posición/g, "ポジションサイズ"],
  [/Tenencias Actuales de BTC/g, "現在のBTC保有量"],
  [/Tus Tenencias de BTC/g, "あなたのBTC保有数量"],
  [/Conversor de Monedas Bitcoin/g, "ビットコイン通貨換算機"],
  [/Conversor de Divisas Bitcoin/g, "ビットコイン為替換算機"],
  [/Convierte Bitcoin a cualquier divisa mundial al instante con cotizaciones en tiempo real\. Enter BTC or fiat amount &mdash; both fields sync automatically\./g,
   "リアルタイム為替レートでビットコインを世界各国の法定通貨へ即座に換算。BTCまたは法定通貨の金額を入力すると自動で双方向同期されます。"],
  [/Consultando cotizaciones\.\.\./g, "為替レートを取得中..."],
  [/Error al obtener tasas/g, "レート取得エラー"],
  [/Cotizaciones en vivo/g, "リアルタイム為替レート"],
  [/Cotizaciones en Todas las Monedas/g, "主要通貨の一覧レート"],
  [/Cotizaciones en Todas las Divisas/g, "主要通貨の一覧レート"],
  [/Updating\.\.\./g, "更新中..."],
  [/No parece ser una dirección válida de la red Bitcoin\./g, "有効なビットコインネットワークアドレスではないようです。"],
  [/Territorio de Burbuja Máxima/g, "極度のバブル領域"],
  [/SELL! This is an extreme bubble\. Take profits immediately\./g, "売り推奨！極度のバブル領域です。即座の利確を検討してください。"],
  [/¿Es una burbuja\?/g, "バブルの兆候はありますか？"],
  [/Elevated valuations\. Good time to consider gradual profit-taking\./g, "過熱感のある水準です。段階的な利益確定を検討する好機です。"],
  [/Auténtica Liquidación de Regalo/g, "絶好のバーゲンセール領域"],
  [/Extreme undervaluation\. Maximum buying opportunity\./g, "極度の割安水準。歴史的な絶好の買い場シグナルです。"],
  [/Alcanzado en enero 2025 • En Vivo BTC:/g, "2025年1月到達 • BTC現在価格:"],
  [/Bitcoin superó a la inflación por un/g, "ビットコインはインフレ率を大きく上回りました：+"],
  [/Historial de Halvings de Bitcoin — Datos Históricos/g, "ビットコイン過去の半減期実績データ"],
  [/Movimiento de Precio/g, "価格変動"],
  [/Tarifa de financiamiento est\. \(diaria\)/g, "日次ファンディング手数料（想定）"],
  [/Variación de Precio/g, "価格変動率"],
  [/Tu Compra en Cajero ATM/g, "ビットコインATMでの購入試算"],
  [/Operador del Cajero \(o ingresa una comisión personalizada\)/g, "ATM事業者（またはカスタム手数料を入力）"],
  [/BTC en exchange \(comisión 0\.5%\)/g, "取引所で購入した場合（手数料0.5%）"],
  [/Sobrecosto del cajero vs exchange/g, "取引所と比較したATM割高コスト"],
  [/more expensive/g, "割高"],
  [/Monto en Efectivo \(\$ USD\)/g, "投入現金（$ USD）"],
  [/Total de Direcciones de Bitcoin/g, "ビットコイン総アドレス数"],
  [/Tu percentil de riqueza/g, "あなたの保有額ランキング（パーセンタイル）"],
  [/Hitos de Riqueza en Bitcoin — Clasificación Global/g, "ビットコイン保有階層別 — 世界分布ランキング"],
  [/`✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia`/g, "`✅ 利益率 +${fmt(Math.abs(breakEvenDist), 1)}%（含み益）`"],
  [/`📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`/g, "`📉 損益分岐点まであと +${fmt(Math.abs(breakEvenDist), 1)}% の上昇が必要です`"],
  [/Costo Medio de Compra/g, "平均取得原価"],
  [/Calculadora para Promediar a la Baja \/ Objetivo de Precio Promedio/g, "ナンピン（買い下がり）・平均取得価格目標計算機"],
  [/Tipo de Comisión/g, "手数料種別"],
  [/Edad de Jubilación:/g, "リタイア想定年齢:"],
  [/Inversión Mensual en Bitcoin \(\$ USD\)/g, "毎月のビットコイン投資額 ($ USD)"],
  [/Ingreso Pasivo Mensual \(Regla del 4%\)/g, "月間不労所得（4%ルール適用）"],
  [/Total BTC en la Jubilación/g, "退職時BTC総保有数"],
  [/Tasa de Crecimiento Utilizada/g, "適用した年利成長率"],
  [/`\$\{growthRate\}%\/year`/g, "`年利 \${growthRate}%`"],
  [/`\$\{years\} years`/g, "`\${years} 年間`"],
  [/Años de Inversión/g, "積立年数"],
  [/Acumulación Año por Año \(\$\$\{monthly\}\/mo @ \{growthRate\}% growth\)/g, "年次別資産推移（月額 $${monthly} @ 年利 {growthRate}% 想定）"],
  [/\+25% de ganancia/g, "+25% 利益目標"],
  [/\+50% de ganancia/g, "+50% 利益目標"],
  [/Precio de Entrada \(\$ USD\) — lo que pagaste por BTC/g, "エントリー価格 ($ USD) — BTC購入単価"],
  [/Precio Actual de BTC \(\$ USD\)/g, "BTC現在価格 ($ USD)"],
  [/Tipo de Meta de Beneficio/g, "目標利益タイプ"],
  [/Valor Objetivo del Portafolio/g, "目標資産総額"],
  [/Todos los Hitos de Beneficio — \$\{fmt\(inv\)\} invested @ \$\{fmt\(entry, 0\)\} entry/g, "利益マイルストーン一覧 — 投資元本 $${fmt(inv)} @ 買値 $${fmt(entry, 0)}"],
  [/Todos los Hitos de Beneficio/g, "全利益マイルストーン"],
  [/>From Current</g, ">現在値から<"],
  [/Reset to 1 BTC/g, "1 BTCにリセット"],

  // UI & Actions
  [/Precio de Compra/g, "購入価格"],
  [/Precio de compra/g, "購入価格"],
  [/Precio de Venta/g, "売却価格"],
  [/Precio de venta/g, "売却価格"],
  [/Precio de Entrada/g, "エントリー価格"],
  [/Precio de entrada \(Entry\)/g, "エントリー価格 (Entry)"],
  [/Precio de entrada/g, "エントリー価格"],
  [/Precio de Salida/g, "エグジット価格"],
  [/Precio de salida \(Exit\)/g, "エグジット価格 (Exit)"],
  [/Precio de salida/g, "エグジット価格"],
  [/Monto de Inversión/g, "投資金額"],
  [/Monto de inversión/g, "投資金額"],
  [/Cantidad Invertida/g, "投資総額"],
  [/Cantidad invertida/g, "投資金額"],
  [/Comisión de Compra/g, "購入時手数料"],
  [/Comisión de compra/g, "購入時手数料"],
  [/Comisión de Venta/g, "売却時手数料"],
  [/Comisión de venta/g, "売却時手数料"],
  [/Comisión de Entrada/g, "エントリー手数料"],
  [/Comisión de Salida/g, "エグジット手数料"],
  [/Comisión del Pool/g, "マイニングプール手数料"],
  [/Comisiones de Cambio/g, "取引所手数料"],
  [/Comisiones Totales/g, "手数料合計"],
  [/Comisiones totales/g, "手数料合計"],
  [/Comisiones/g, "手数料"],
  [/Comisión/g, "手数料"],
  [/Calcular Ganancia/g, "利益を計算"],
  [/Calcular Ganancias/g, "利益を計算"],
  [/Calcular Resultados DCA/g, "DCA結果を計算"],
  [/>Calcular</g, ">計算する<"],
  [/>Restablecer</g, ">リセット<"],
  [/>Reiniciar</g, ">リセット<"],
  [/>Compartir</g, ">共有<"],
  [/Copiar enlace/g, "リンクをコピー"],
  [/Enlace copiado/g, "リンクをコピーしました！"],
  [/¡Copiado!/g, "コピー完了！"],
  [/Copiado al portapapeles/g, "クリップボードにコピーしました"],
  [/Exportar CSV/g, "CSVエクスポート"],
  [/>Resultados</g, ">計算結果<"],
  [/>Resumen</g, ">概要<"],
  [/Publicidad/g, "スポンサーリンク"],
  [/>Actualizar</g, ">最新情報に更新<"],
  [/Fijar compra/g, "購入価格に設定"],
  [/Fijar venta/g, "売却価格に設定"],
  [/Precio actual de/g, "現在の価格："],
  [/>Detalles</g, ">詳細<"],
  [/>Configuración</g, ">設定<"],
  [/Opciones avanzadas/g, "高度な設定"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "純損益"],
  [/Beneficio Neto/g, "純利益"],
  [/Beneficio neto/g, "純利益"],
  [/Pérdida Neta/g, "純損失"],
  [/Pérdida neta/g, "純損失"],
  [/Ganancia Total/g, "総利益"],
  [/Ganancia total/g, "総利益"],
  [/Pérdida Total/g, "総損失"],
  [/Pérdida total/g, "総損失"],
  [/Ganancia \/ Pérdida/g, "損益"],
  [/>Ganancia</g, ">利益<"],
  [/>Pérdida</g, ">損失<"],
  [/Punto de Equilibrio/g, "損益分岐点（Break-Even）"],
  [/Precio de Equilibrio/g, "損益分岐価格"],
  [/Retorno \(ROI\)/g, "収益率（ROI）"],
  [/Múltiplo de Retorno/g, "リターン倍率"],
  [/Múltiplo de Ganancia/g, "利益倍率"],
  [/Cantidad de BTC/g, "BTC数量"],
  [/Valor Final/g, "最終評価額"],
  [/Capital Invertido/g, "投資元本"],
  [/Inversión Total/g, "総投資額"],
  [/Inversión total/g, "総投資額"],
  [/Valor del Portafolio/g, "ポートフォリオ総額"],
  [/Precio Promedio de Compra/g, "平均購入単価"],
  [/Precio Promedio de Entrada/g, "平均エントリー価格"],
  [/Precio Promedio/g, "平均価格"],

  // DCA & Savings
  [/>Frecuencia</g, ">積立頻度<"],
  [/label: "Frecuencia"/g, 'label: "積立頻度"'],
  [/>Diario</g, ">毎日<"],
  [/>Diaria</g, ">毎日<"],
  [/>Semanal</g, ">毎週<"],
  [/>Quincenal</g, ">隔週（2週ごと）<"],
  [/>Mensual</g, ">毎月<"],
  [/label: "Diario"/g, 'label: "毎日"'],
  [/label: "Semanal"/g, 'label: "毎週"'],
  [/label: "Quincenal"/g, 'label: "隔週"'],
  [/label: "Mensual"/g, 'label: "毎月"'],
  [/Fecha de Inicio/g, "開始日"],
  [/Fecha de Fin/g, "終了日"],
  [/>Fecha</g, ">日付<"],
  [/Resultados DCA/g, "DCA積立計算結果"],
  [/Inversión Única/g, "一括投資（Lump Sum）"],
  [/Estrategia DCA/g, "DCA積立戦略"],
  [/Bitcoins Acumulados/g, "累積獲得ビットコイン"],
  [/Satoshis Acumulados/g, "累積獲得Satoshi"],
  [/Precios Históricos/g, "価格推移履歴"],
  [/\bDías\b/g, "日"],
  [/\bdías\b/g, "日"],
  [/\bSemanas\b/g, "週"],
  [/\bsemanas\b/g, "週"],
  [/\bMeses\b/g, "ヶ月"],
  [/\bmeses\b/g, "ヶ月"],
  [/\bAños\b/g, "年"],
  [/\baños\b/g, "年"],
  [/\bAño\b/g, "年"],
  [/\baño\b/g, "年"],

  // Mining
  [/Tasa de Hash/g, "ハッシュレート"],
  [/Dificultad de Red/g, "ネットワーク採掘難易度"],
  [/Consumo de Energía/g, "消費電力"],
  [/Consumo Eléctrico/g, "消費電力"],
  [/Costo Eléctrico/g, "電気料金"],
  [/Costo de la Electricidad/g, "電気代単価"],
  [/Recompensa por Bloque/g, "ブロック報酬"],
  [/Ingresos Diarios/g, "1日あたり売上"],
  [/Ingresos Mensuales/g, "月間売上"],
  [/Costos Eléctricos Diarios/g, "1日あたり電気代"],
  [/Ganancia Diaria/g, "日次利益"],
  [/Ganancia Mensual/g, "月次利益"],
  [/Ganancia Anual/g, "年次利益"],

  // Halving
  [/Días Restantes/g, "残り日数"],
  [/Bloques Restantes/g, "残りブロック数"],
  [/Altura de Bloque Actual/g, "現在のブロック高"],
  [/Bloque del Halving/g, "半減期ブロック高"],
  [/Fecha Estimada/g, "想定到達日時"],
  [/Recompensa Actual/g, "現在の報酬"],
  [/Recompensa Futura/g, "半減期後の報酬"],

  // Trading & Leverage
  [/Apalancamiento/g, "レバレッジ倍率"],
  [/Precio de Liquidación/g, "強制清算（ロスカット）価格"],
  [/Margen Inicial/g, "必要証拠金"],
  [/Margen de Mantenimiento/g, "維持証拠金"],
  [/Ratio de Margen/g, "証拠金維持率"],
  [/Posición Larga \(Long\)/g, "ロングポジション (買い)"],
  [/Posición Corta \(Short\)/g, "ショートポジション (売り)"],
  [/>Largo</g, ">ロング<"],
  [/>Corto</g, ">ショート<"],
  [/Distancia a Liquidación/g, "ロスカットまでの価格差"],
  [/Nivel de Riesgo/g, "リスク水準"],

  // Market Sentiment
  [/Miedo Extremo/g, "極度の恐怖 (Extreme Fear)"],
  [/Miedo/g, "恐怖 (Fear)"],
  [/Neutral/g, "中立 (Neutral)"],
  [/Codicia/g, "強欲 (Greed)"],
  [/Codicia Extrema/g, "極度の強欲 (Extreme Greed)"],
  [/Índice de Miedo y Codicia/g, "恐怖＆強欲指数（Fear & Greed Index）"],

  // Fees & Satoshis
  [/Prioridad Alta/g, "高優先度（最短承認）"],
  [/Prioridad Media/g, "通常優先度（約30分）"],
  [/Prioridad Baja/g, "低優先度（経済的）"],
  [/sats\/vB/g, "sat/vB"],
  [/Tarifa Estimada/g, "見積もり手数料"],
  [/Tarifa Recomendada/g, "推奨送金手数料"],
  [/Tamaño de Transacción/g, "トランザクションサイズ"],
  [/Entradas/g, "インプット"],
  [/Salidas/g, "アウトプット"],
  [/Valor en Satoshis/g, "Satoshi換算値"],
  [/Conversión a USD/g, "米ドル（USD）換算"],
  [/Conversión a EUR/g, "ユーロ（EUR）換算"],
  [/Conversión a JPY/g, "日本円（JPY）換算"],
  [/Conversión a VND/g, "ベトナムドン（VND）換算"],
];

for (const m of SLUG_MAP) {
  const SLUG = m.jaSlug;
  const esSlug = m.esSlug;
  const jaToolDir = path.join("src/app/ja/tsuru", SLUG);
  const esClientPath = path.join("src/app/es/herramientas", esSlug, "client.tsx");

  if (!fs.existsSync(jaToolDir)) {
    fs.mkdirSync(jaToolDir, { recursive: true });
  }

  // 1. Generate page.tsx (Server-Side Component with SEO schemas & educational content)
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_JA, buildMetadataJa, buildWebAppSchemaJa, buildBreadcrumbSchemaJa } from "@/lib/tool-seo-ja";
import { buildFAQSchemaJa } from "@/lib/tool-faq-ja";
import ToolEducationalJa from "@/components/ToolEducationalJa";
import ToolFaqJa from "@/components/ToolFaqJa";
import RelatedToolsJa from "@/components/RelatedToolsJa";
import ToolClient from "./client";

const SLUG = "${SLUG}";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_JA[SLUG];
  if (!meta) return { title: "${m.nameJa} — BTCCO" };
  return buildMetadataJa(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_JA[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaJa(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaJa(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaJa(SLUG);

  return (
    <>
      {webAppSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
      )}
      {breadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
      )}
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ToolClient />
      <div className="max-w-4xl mx-auto px-4 pb-12">
        <ToolEducationalJa slug={SLUG} />
        <ToolFaqJa slug={SLUG} />
        <RelatedToolsJa currentSlug={SLUG} />
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
`;
  fs.writeFileSync(path.join(jaToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Japanese
  let jaClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Safeguard identifiers: normalize export function and internal handlers/types
  jaClientCode = jaClientCode.replace(/export default function \w+\(/g, "export default function ToolClient(");
  jaClientCode = jaClientCode.replace(/handleCompartir/g, "handleShare");
  jaClientCode = jaClientCode.replace(/handleReiniciar/g, "handleReset");
  jaClientCode = jaClientCode.replace(/handleRestablecer/g, "handleReset");
  jaClientCode = jaClientCode.replace(/handleCopiar/g, "handleCopy");
  jaClientCode = jaClientCode.replace(/setFrecuencia/g, "setFrequency");
  jaClientCode = jaClientCode.replace(/<Frecuencia>/g, "<Frequency>");
  jaClientCode = jaClientCode.replace(/\bas Frecuencia\b/g, "as Frequency");
  jaClientCode = jaClientCode.replace(/type Frecuencia =/g, "type Frequency =");
  jaClientCode = jaClientCode.replace(/: Frecuencia/g, ": Frequency");

  // Apply translations
  for (const [pattern, replacement] of jaTranslations) {
    jaClientCode = jaClientCode.replace(pattern, replacement);
  }

  // Replace Spanish tool title and description on top of client with Japanese
  jaClientCode = jaClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameJa}</h1>`
  );
  jaClientCode = jaClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descJa}</p>`
  );

  fs.writeFileSync(path.join(jaToolDir, "client.tsx"), jaClientCode, "utf-8");
}

console.log("Successfully generated all 35 Japanese tool pages & clients!");

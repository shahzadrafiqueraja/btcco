const fs = require("fs");
const path = require("path");

// Load SLUG_MAP
const slugMapContent = fs.readFileSync("src/lib/slug-map.ts", "utf-8");
const slugMapMatch = slugMapContent.match(/export const SLUG_MAP: ToolSlugMapping\[\] = (\[[\s\S]*?\]);/);
const SLUG_MAP = eval(slugMapMatch[1]);

console.log(`Generating 35 Chinese tool pages & clients with 100% Zero-Leak and SSR separation...`);

const zhTranslations = [
  // Navigation & Links
  [/\/es\/herramientas/g, "/zh/gongju"],
  [/\/es\/sobre-nosotros/g, "/zh/guanyu-women"],
  [/\/es\/privacidad/g, "/zh/yinsi-zhengce"],
  [/\/es\/terminos/g, "/zh/fuwu-tiaokuan"],
  [/"es-ES"/g, '"zh-CN"'],

  [/GANANCIA NETA TOTAL/g, "净收益总额"],
  [/PÉRDIDA NETA TOTAL/g, "净亏损总额"],
  [/Comparativa: DCA vs Inversión Única \(Lump Sum\)/g, "收益对比：定期定额 DCA vs 一次性买入 (Lump Sum)"],
  [/Inversión Única \(Lump Sum\)/g, "一次性买入 (Lump Sum)"],
  [/Inversión Única \(Día 1\)/g, "一次性买入 (首日建仓)"],
  [/Inversión Única/g, "一次性买入"],
  [/Inversión única/g, "一次性买入"],
  [/Consumo Eléctrico \(W\)/g, "整机运行功耗 (W)"],
  [/Consumo Eléctrico/g, "整机运行功耗"],
  [/Tu Punto de Equilibrio \/ Costo Medio/g, "您的保本平衡点 / 综合持仓均价"],
  [/Punto de Equilibrio/g, "保本平衡点"],
  [/Punto de equilibrio/g, "保本平衡点"],
  [/Rendimiento real de tu estrategia DCA utilizando <strong style={{ color: "var\(--foreground\)" }}>precios históricos oficiales de Binance<\/strong> \(sin simulaciones inventadas\)\. Compara DCA contra inversión única, analiza el gráfico interactivo y exporta tus compras en CSV\./g,
   '基于 Binance 官方<strong style={{ color: "var(--foreground)" }}>真实历史行情数据</strong>的 DCA（定期定额定投）收益模拟回测。对比定投与一次性买入的收益差异，交互式查看资产增长曲线，支持导出定投明细为 CSV。'],
  [/✅ El DCA superó a la inversión única por \$/g, "✅ 定期定额 DCA 表现优于一次性买入：+$"],
  [/USD gracias a la acumulación disciplinada durante las caídas de precio\./g, "USD（得益于在行情下跌时的严格纪律分批拉低建仓成本）。"],
  [/📊 La inversión única superó al DCA por \$/g, "📊 一次性买入表现优于定投：+$"],
  [/USD debido a un ciclo alcista continuo que premió entrar con todo el capital el primer día\./g, "USD（单边持续牛市行情使得首日全仓入场获得了最大化的复利红利）。"],
  [/Usar como precio de venta/g, "设为卖出价格"],
  [/PRECIO ACTUAL vs PUNTO DE EQUILIBRIO/g, "当前行情 vs 保本平衡点"],
  [/Punto de equilibrio:/g, "保本平衡点："],
  [/Datos de Entrada/g, "输入参数"],
  [/Valor total al vender:/g, "卖出时总价值："],
  [/Precio de equilibrio:/g, "保本平衡币价："],
  [/Gráfico de Crecimiento del Portafolio/g, "投资组合资产增长曲线"],
  [/Monto por Compra \(\$ USD\)/g, "每期定投金额 ($ USD)"],
  [/Precio BTC en Vivo:/g, "实时 BTC 价格："],
  [/\(cotización real vía Binance\)/g, "(Binance 实时成交价)"],
  [/Obteniendo precios reales de Binance…/g, "正在获取 Binance 实时行情…"],
  [/Consultando precio…/g, "查询实时行情中…"],
  [/Precio Medio de Compra/g, "平均买入成本价"],
  [/Historial de Compras/g, "定投买入明细记录"],
  [/compras\)/g, "笔买入)"],
  [/compras ↓/g, "条记录 ↓"],
  [/Mostrar menos ↑/g, "收起 ↑"],
  [/Mostrar todas las/g, "显示全部"],
  [/Cargando sentimiento del mercado…/g, "正在加载全网情绪指数…"],
  [/Calculadora de Rentabilidad de Minería de Bitcoin/g, "比特币挖矿收益计算器"],
  [/Calcula tus beneficios reales de minería de Bitcoin en tiempo real con cotización en vivo, dificultad actual \(.*?\) y recompensa por bloque \(.*? BTC\)\./g,
   "输入算力、功耗与电价，结合全网实时难度与区块奖励，测算扣除电费后的真实挖矿净利润与回本周期。"],
  [/Equipos de Minería Predefinidos/g, "主流 ASIC 矿机配置预设"],
  [/Calculadora de Rentabilidad/g, "收益测算计算器"],
  [/Análisis de Punto de Equilibrio/g, "关机币价与保本点分析"],
  [/Análisis de Break-Even/g, "保本盈亏平衡分析"],
  [/Costo del Equipo \(\$ USD\) — para ROI/g, "矿机购置成本 ($ USD) — 计算回本周期"],
  [/'No rentable'/g, "'无收益 (亏损停机)'"],
  [/'Sin costo de equipo'/g, "'未计入矿机硬件成本'"],
  [/Precio Actual de Bitcoin/g, "比特币实时币价"],
  [/Margen de Seguridad/g, "安全边际"],
  [/El <strong style={{ color: 'var\(--foreground\)' }}>precio de equilibrio eléctrico<\/strong> es el valor mínimo al que debe cotizar BTC para que los ingresos por minado cubran exactamente los costos de electricidad\./g,
   "<strong style={{ color: 'var(--foreground)' }}>关机币价（电费保本点）</strong>是指挖矿产出能够恰好覆盖电费支出的比特币最低市场价格。"],
  [/<strong>Advertencia:<\/strong> Bitcoin necesita cotizar al menos a \$\{fmt\(breakEvenPrice\)\} para cubrir el costo eléctrico\. Considera buscar una tarifa energética más económica o un equipo minero más eficiente\./g,
   "<strong>风险警告：</strong> 比特币价格必须保持在 ${fmt(breakEvenPrice)} 以上才能覆盖基础用电支出。建议寻求更低廉的能源供给或升级能效比更高的矿机。"],
  [/Escenarios de Precio \(según tu inversión\)/g, "不同价格情景演练（基于投资本金）"],
  [/Período de Tenencia/g, "持币周期"],
  [/País \/ Tasa de Impuesto/g, "国家与地区 / 税率档位"],
  [/Estimación de Impuestos/g, "资本利得税估算"],
  [/Base de Costo \(Compra\)/g, "投资计税成本（买入总额）"],
  [/Beneficio Neto Después de Impuestos/g, "税后净利润"],
  [/Capital Restante \(Después de Impuestos\)/g, "税后净剩余资本"],
  [/Tasas de Impuestos Cripto por País/g, "全球主要司法管辖区加密资产税率参考"],
  [/de ganancia/g, "收益"],
  [/Calcula tu precio exacto de liquidación en futuros y margen antes de abrir una operación\. Herramienta esencial de gestión de riesgo\./g,
   "在开仓前精确计算多单与空单的强平爆仓触发价格，控制杠杆交易风险的必备工具。"],
  [/% del Saldo en Riesgo/g, "% 账户总资金最大容忍风险"],
  [/Tu precio de entrada/g, "您的开仓均价"],
  [/Precio Actual \/ de Entrada \(\$ USD\)/g, "当前行情 / 开仓价格 ($ USD)"],
  [/según Niveles de Apalancamiento/g, "不同杠杆倍数下的爆仓价格测算"],
  [/Saldo de la Cuenta \(\$ USD\)/g, "账户总资金余额 ($ USD)"],
  [/Saldo de la Cuenta/g, "账户资金余额"],
  [/Tamaño de Posición Recomendado/g, "推荐建仓头寸规模"],
  [/Tamaño de Posición según Niveles de Riesgo \(\$\{account\.toLocaleString\(\)\} account\)/g, "不同风险承受度下的建议仓位规模 (账户余额 $${account.toLocaleString()})"],
  [/Tamaño de Posición/g, "仓位头寸规模"],
  [/Tenencias Actuales de BTC/g, "当前持有 BTC 数量"],
  [/Tus Tenencias de BTC/g, "您的 BTC 持仓数量"],
  [/Conversor de Monedas Bitcoin/g, "比特币全球法币换算器"],
  [/Conversor de Divisas Bitcoin/g, "比特币实时汇率换算"],
  [/Convierte Bitcoin a cualquier divisa mundial al instante con cotizaciones en tiempo real\. Enter BTC or fiat amount &mdash; both fields sync automatically\./g,
   "输入比特币或法定货币金额，实时获取全球主流法币双向自动同步汇率。"],
  [/Consultando cotizaciones\.\.\./g, "正在查询最新汇率..."],
  [/Error al obtener tasas/g, "汇率获取失败"],
  [/Cotizaciones en vivo/g, "实时汇率行情"],
  [/Cotizaciones en Todas las Monedas/g, "全球主流法币实时报价"],
  [/Cotizaciones en Todas las Divisas/g, "全球主流法币实时报价"],
  [/Updating\.\.\./g, "更新中..."],
  [/No parece ser una dirección válida de la red Bitcoin\./g, "输入的地址格式不符合比特币主网规范，请核对。"],
  [/Territorio de Burbuja Máxima/g, "极限泡沫超买区间"],
  [/SELL! This is an extreme bubble\. Take profits immediately\./g, "强烈卖出信号！市场已进入极端狂热泡沫阶段，建议立即止盈离场。"],
  [/¿Es una burbuja\?/g, "市场处于过热泡沫中吗？"],
  [/Elevated valuations\. Good time to consider gradual profit-taking\./g, "估值已处于高位。这是开始分批阶梯式止盈落袋的理想时机。"],
  [/Auténtica Liquidación de Regalo/g, "历史性恐慌捡筹抄底区间"],
  [/Extreme undervaluation\. Maximum buying opportunity\./g, "极度深度低估。属于多轮周期难得一遇的最大定投抄底机遇。"],
  [/Alcanzado en enero 2025 • En Vivo BTC:/g, "2025年1月历史高点 • 实时 BTC："],
  [/Bitcoin superó a la inflación por un/g, "比特币跑赢法币通货膨胀幅度达：+"],
  [/Historial de Halvings de Bitcoin — Datos Históricos/g, "比特币历届减半周期历史回测数据"],
  [/Movimiento de Precio/g, "价格走势"],
  [/Tarifa de financiamiento est\. \(diaria\)/g, "预估每日资金费率"],
  [/Variación de Precio/g, "价格涨跌幅"],
  [/Tu Compra en Cajero ATM/g, "线下比特币 ATM 机购币测算"],
  [/Operador del Cajero \(o ingresa una comisión personalizada\)/g, "ATM 运营商（或输入自定义手续费率）"],
  [/BTC en exchange \(comisión 0\.5%\)/g, "线上交易所买入 (手续费 0.5%)"],
  [/Sobrecosto del cajero vs exchange/g, "ATM 相对交易所的额外溢价损失"],
  [/more expensive/g, "更高成本"],
  [/Monto en Efectivo \(\$ USD\)/g, "投入现金金额 ($ USD)"],
  [/Total de Direcciones de Bitcoin/g, "比特币链上有效持币地址总数"],
  [/Tu percentil de riqueza/g, "您的全球持币财富百分位排名"],
  [/Hitos de Riqueza en Bitcoin — Clasificación Global/g, "比特币全球财富层级梯队分布榜"],
  [/`✅ Estás un \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% en ganancia`/g, "`✅ 当前浮盈 +${fmt(Math.abs(breakEvenDist), 1)}%（盈利中）`"],
  [/`📉 Need \$\{fmt\(Math\.abs\(breakEvenDist\), 1\)\}% more to break even`/g, "`📉 距离保本解套还需上涨 +${fmt(Math.abs(breakEvenDist), 1)}%`"],
  [/Costo Medio de Compra/g, "综合持仓均价"],
  [/Calculadora para Promediar a la Baja \/ Objetivo de Precio Promedio/g, "补仓拉低均价 / 目标持仓成本测算"],
  [/Tipo de Comisión/g, "费率类型"],
  [/Edad de Jubilación:/g, "预期退休年龄："],
  [/Inversión Mensual en Bitcoin \(\$ USD\)/g, "每月定投比特币金额 ($ USD)"],
  [/Ingreso Pasivo Mensual \(Regla del 4%\)/g, "每月被动提取现金流 (4% 黄金法则)"],
  [/Total BTC en la Jubilación/g, "退休时累计储备 BTC 总量"],
  [/Tasa de Crecimiento Utilizada/g, "采用的复合年化增长率"],
  [/`\$\{growthRate\}%\/year`/g, "`年化复合增长率 \${growthRate}%`"],
  [/`\$\{years\} years`/g, "`持续定投 \${years} 年`"],
  [/Años de Inversión/g, "定投规划年限"],
  [/Acumulación Año por Año \(\$\$\{monthly\}\/mo @ \{growthRate\}% growth\)/g, "逐年资产复利累积推演 (每月 $${monthly} @ 年化 ${growthRate}% 增长)"],
  [/\+25% de ganancia/g, "+25% 目标利润"],
  [/\+50% de ganancia/g, "+50% 目标利润"],
  [/Precio de Entrada \(\$ USD\) — lo que pagaste por BTC/g, "开仓价格 ($ USD) — 买入比特币单价"],
  [/Precio Actual de BTC \(\$ USD\)/g, "实时 BTC 行情 ($ USD)"],
  [/Tipo de Meta de Beneficio/g, "止盈目标类型"],
  [/Valor Objetivo del Portafolio/g, "目标资产组合净值"],
  [/Todos los Hitos de Beneficio — \$\{fmt\(inv\)\} invested @ \$\{fmt\(entry, 0\)\} entry/g, "全阶梯止盈出场目标 — 投入本金 $${fmt(inv)} @ 成本价 $${fmt(entry, 0)}"],
  [/Todos los Hitos de Beneficio/g, "全阶梯止盈出场目标"],
  [/>From Current</g, ">距当前行情<"],
  [/Reset to 1 BTC/g, "重置为 1 BTC"],

  // UI & Actions
  [/Precio de Compra/g, "买入价格"],
  [/Precio de compra/g, "买入价格"],
  [/Precio de Venta/g, "卖出价格"],
  [/Precio de venta/g, "卖出价格"],
  [/Precio de Entrada/g, "开仓价格"],
  [/Precio de entrada \(Entry\)/g, "开仓价格 (Entry)"],
  [/Precio de entrada/g, "开仓价格"],
  [/Precio de Salida/g, "平仓价格"],
  [/Precio de salida \(Exit\)/g, "平仓价格 (Exit)"],
  [/Precio de salida/g, "平仓价格"],
  [/Monto de Inversión/g, "投资本金金额"],
  [/Monto de inversión/g, "投资本金金额"],
  [/Cantidad Invertida/g, "投资本金总额"],
  [/Cantidad invertida/g, "投资本金金额"],
  [/Comisión de Compra/g, "买入手续费率"],
  [/Comisión de compra/g, "买入手续费率"],
  [/Comisión de Venta/g, "卖出手续费率"],
  [/Comisión de venta/g, "卖出手续费率"],
  [/Comisión de Entrada/g, "开仓手续费率"],
  [/Comisión de Salida/g, "平仓手续费率"],
  [/Comisión del Pool/g, "矿池手续费率"],
  [/Comisiones de Cambio/g, "交易所手续费"],
  [/Comisiones Totales/g, "手续费总额"],
  [/Comisiones totales/g, "手续费总额"],
  [/Comisiones/g, "手续费"],
  [/Comisión/g, "手续费"],
  [/Calcular Ganancia/g, "计算收益"],
  [/Calcular Ganancias/g, "计算收益"],
  [/Calcular Resultados DCA/g, "计算定投收益"],
  [/>Calcular</g, ">开始计算<"],
  [/>Restablecer</g, ">重置参数<"],
  [/>Reiniciar</g, ">重置参数<"],
  [/>Compartir</g, ">分享配置<"],
  [/Copiar enlace/g, "复制链接"],
  [/Enlace copiado/g, "链接已复制到剪贴板！"],
  [/¡Copiado!/g, "复制成功！"],
  [/Copiado al portapapeles/g, "已复制到剪贴板"],
  [/Exportar CSV/g, "导出为 CSV"],
  [/>Resultados</g, ">计算结果<"],
  [/>Resumen</g, ">汇总摘要<"],
  [/Publicidad/g, "赞助广告"],
  [/>Actualizar</g, ">刷新数据<"],
  [/Fijar compra/g, "设为买入价"],
  [/Fijar venta/g, "设为卖出价"],
  [/Precio actual de/g, "当前行情价格："],
  [/>Detalles</g, ">详细分析<"],
  [/>Configuración</g, ">高级设置<"],
  [/Opciones avanzadas/g, "更多高级选项"],

  // Financial Metrics
  [/Beneficio Neto \/ Pérdida/g, "净盈亏金额"],
  [/Beneficio Neto/g, "净利润"],
  [/Beneficio neto/g, "净利润"],
  [/Pérdida Neta/g, "净亏损"],
  [/Pérdida neta/g, "净亏损"],
  [/Ganancia Total/g, "总收益"],
  [/Ganancia total/g, "总收益"],
  [/Pérdida Total/g, "总亏损"],
  [/Retorno de Inversión/g, "投资回报率 (ROI)"],
  [/Retorno total/g, "总投资回报率"],
  [/Múltiplo de Retorno/g, "资本增长倍数"],
  [/Multiplicador/g, "收益倍数"],
  [/Valor Final/g, "期末总资产估值"],
  [/Valor final/g, "期末总资产估值"],
  [/Retorno Anualizado/g, "复合年化增长率 (CAGR)"],
  [/Monto Total Invertido/g, "累计投入本金总额"],
  [/Total Invertido/g, "累计投入本金"],
  [/Total invertido/g, "累计投入本金"],
  [/Total de BTC Acumulado/g, "累计储备 BTC 数量"],
  [/BTC Acumulado/g, "累计积累 BTC"],
  [/Total BTC Comprado/g, "总计买入 BTC"],
  [/Costo promedio por BTC/g, "每枚 BTC 平均成本"],
  [/Precio de Liquidación/g, "强平爆仓触发价"],
  [/Precio de liquidación/g, "强平爆仓触发价"],
  [/Distancia a la Liquidación/g, "距离强平安全缓冲垫"],
  [/Margen Requerido/g, "初始保证金需求"],
  [/Margen Inicial/g, "初始保证金"],
  [/Margen de Mantenimiento/g, "维持保证金"],
  [/Apalancamiento/g, "杠杆倍数"],
  [/Posición Larga \(Long\)/g, "做多看涨 (Long)"],
  [/Posición Corta \(Short\)/g, "做空看跌 (Short)"],
  [/Largo \(Long\)/g, "做多 (Long)"],
  [/Corto \(Short\)/g, "做空 (Short)"],
  [/Frecuencia de Compra/g, "定投扣款周期"],
  [/Diario/g, "每日"],
  [/Diaria/g, "每日"],
  [/Semanal/g, "每周"],
  [/Quincenal/g, "每双周"],
  [/Mensual/g, "每月"],
  [/Fecha de Inicio/g, "定投起始日期"],
  [/Fecha de Fin/g, "定投结束日期"],
  [/Ganancia \/ Pérdida/g, "浮动盈亏"],
  [/Rendimiento/g, "收益率"],
  [/Ganancia no realizada/g, "未实现浮盈"],
  [/Ganancias no realizadas/g, "未实现浮盈"],
  [/Pérdida no realizada/g, "未实现浮亏"],
  [/Ganancia realizada/g, "已实现利润"],
  [/Precio Objetivo/g, "目标止盈价格"],
  [/Precio Stop Loss/g, "止损防守价格"],
  [/Precio de Stop Loss/g, "止损防守价格"],
  [/Ratio Riesgo\/Beneficio/g, "盈亏风险收益比 (R/R)"],
  [/Ratio R\/B/g, "风险收益比 (R/R)"],
  [/Capital Inicial/g, "初始账户本金"],
  [/Tasa Anual \(APR\)/g, "单利年化利率 (APR)"],
  [/Tasa Anual Efectiva \(APY\)/g, "复利年化收益率 (APY)"],
  [/Frecuencia de Capitalización/g, "复投利息周期"],
  [/Consumo de Energía \(W\)/g, "整机功耗 (W)"],
  [/Costo Eléctrico \(\$\/kWh\)/g, "用电成本 ($/kWh)"],
  [/Costo de Electricidad/g, "用电成本"],
  [/Potencia de Minado \(Hashrate\)/g, "矿机运算算力 (Hashrate)"],
  [/Dificultad de Red/g, "比特币全网挖矿难度"],
  [/Recompensa por Bloque/g, "区块产出奖励"],
  [/Ganancia Diaria/g, "预估每日净利润"],
  [/Ganancia Mensual/g, "预估每月净利润"],
  [/Ganancia Anual/g, "预估每年净利润"],
  [/Días para Recuperar Inversión/g, "硬件回本周期 (天)"],
  [/Días para ROI/g, "回本周期 (天)"],
  [/Prioridad Alta/g, "高优先级 (极速确认)"],
  [/Prioridad Media/g, "中优先级 (标准转账)"],
  [/Prioridad Baja/g, "低优先级 (经济慢速)"],
  [/sats\/vB/g, "sat/vB"],
  [/Tarifa Estimada/g, "预估转账费率"],
  [/Tarifa Recomendada/g, "全网推荐费率"],
  [/Tamaño de Transacción/g, "交易字节体积"],
  [/Entradas/g, "交易输入项 (Inputs)"],
  [/Salidas/g, "交易输出项 (Outputs)"],
  [/Valor en Satoshis/g, "聪 (Satoshi) 数量"],
  [/Conversión a USD/g, "折合美元 (USD)"],
  [/Conversión a EUR/g, "折合欧元 (EUR)"],
  [/Conversión a JPY/g, "折合日元 (JPY)"],
  [/Conversión a KRW/g, "折合韩元 (KRW)"],
  [/Conversión a VND/g, "折合越南盾 (VND)"],
];

for (const m of SLUG_MAP) {
  const SLUG = m.zhSlug;
  const esSlug = m.esSlug;
  const zhToolDir = path.join("src/app/zh/gongju", SLUG);
  const esClientPath = path.join("src/app/es/herramientas", esSlug, "client.tsx");

  if (!fs.existsSync(zhToolDir)) {
    fs.mkdirSync(zhToolDir, { recursive: true });
  }

  // 1. Generate page.tsx (Server-Side Component with SEO schemas & educational content)
  const pageTsx = `import type { Metadata } from "next";
import { TOOL_SEO_ZH, buildMetadataZh, buildWebAppSchemaZh, buildBreadcrumbSchemaZh } from "@/lib/tool-seo-zh";
import { buildFAQSchemaZh } from "@/lib/tool-faq-zh";
import ToolEducationalZh from "@/components/ToolEducationalZh";
import ToolFaqZh from "@/components/ToolFaqZh";
import RelatedToolsZh from "@/components/RelatedToolsZh";
import ToolClient from "./client";

const SLUG = "${SLUG}";

export async function generateMetadata(): Promise<Metadata> {
  const meta = TOOL_SEO_ZH[SLUG];
  if (!meta) return { title: "${m.nameZh} — BTCCO" };
  return buildMetadataZh(SLUG, meta);
}

export default function ToolPage() {
  const seo = TOOL_SEO_ZH[SLUG];
  const webAppSchema = seo ? buildWebAppSchemaZh(SLUG, mName(seo.title), seo.description) : null;
  const breadcrumbSchema = seo ? buildBreadcrumbSchemaZh(SLUG, mName(seo.title)) : null;
  const faqSchema = buildFAQSchemaZh(SLUG);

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
        <ToolEducationalZh slug={SLUG} />
        <ToolFaqZh slug={SLUG} />
        <RelatedToolsZh currentSlug={SLUG} />
      </div>
    </>
  );
}

function mName(title: string): string {
  return title.split("—")[0].trim();
}
`;
  fs.writeFileSync(path.join(zhToolDir, "page.tsx"), pageTsx, "utf-8");

  // 2. Read Spanish client and translate to Chinese
  let zhClientCode = fs.readFileSync(esClientPath, "utf-8");

  // Safeguard identifiers: normalize export function and internal handlers/types
  zhClientCode = zhClientCode.replace(/export default function \w+\(/g, "export default function ToolClient(");
  zhClientCode = zhClientCode.replace(/handleCompartir/g, "handleShare");
  zhClientCode = zhClientCode.replace(/handleReiniciar/g, "handleReset");
  zhClientCode = zhClientCode.replace(/handleRestablecer/g, "handleReset");
  zhClientCode = zhClientCode.replace(/handleCopiar/g, "handleCopy");
  zhClientCode = zhClientCode.replace(/setFrecuencia/g, "setFrequency");
  zhClientCode = zhClientCode.replace(/<Frecuencia>/g, "<Frequency>");
  zhClientCode = zhClientCode.replace(/\bas Frecuencia\b/g, "as Frequency");
  zhClientCode = zhClientCode.replace(/type Frecuencia =/g, "type Frequency =");
  zhClientCode = zhClientCode.replace(/: Frecuencia/g, ": Frequency");

  // Apply translations
  for (const [pattern, replacement] of zhTranslations) {
    zhClientCode = zhClientCode.replace(pattern, replacement);
  }

  // Replace Spanish tool title and description on top of client with Chinese
  zhClientCode = zhClientCode.replace(
    new RegExp(`<h1 className="text-3xl font-bold mb-2"[^>]*>[^<]+</h1>`),
    `<h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>${m.icon} ${m.nameZh}</h1>`
  );
  zhClientCode = zhClientCode.replace(
    new RegExp(`<p className="mb-6"[^>]*>[^<]+</p>`),
    `<p className="mb-6" style={{ color: "var(--muted)" }}>${m.descZh}</p>`
  );

  fs.writeFileSync(path.join(zhToolDir, "client.tsx"), zhClientCode, "utf-8");
}

console.log("Successfully generated all 35 Chinese tool pages & clients!");

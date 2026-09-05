// Chinese SEO Metadata Registry for all 35 Tools with 18-Way Symmetrical Hreflang Clusters
import type { Metadata } from "next";
import { getMappingByZhSlug } from "./slug-map";

export interface ToolSEOMetaZh {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataZh(zhSlug: string, meta: ToolSEOMetaZh): Metadata {
  const mapping = getMappingByZhSlug(zhSlug);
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
  const zhUrl = `${SITE}/zh/gongju/${zhSlug}`;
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
      canonical: zhUrl,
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
      url: zhUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "zh_CN",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export function buildWebAppSchemaZh(zhSlug: string, toolName: string, desc: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `${toolName} — BTCCO`,
    url: `${SITE}/zh/gongju/${zhSlug}`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "CNY",
    },
    description: desc,
  };
}

export function buildBreadcrumbSchemaZh(zhSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "首页",
        item: `${SITE}/zh`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "工具库",
        item: `${SITE}/zh/gongju`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/zh/gongju/${zhSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_ZH: Record<string, ToolSEOMetaZh> = {
  "bitcoin-shouyi-jisuanqi": {
    title: "比特币收益计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "实时精确计算比特币交易净收益、投资回报率(ROI)及盈亏(PnL)，全额扣除交易所挂单/吃单手续费。",
    keywords: ["比特币收益计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-dca-dingtou-jisuanqi": {
    title: "比特币DCA定投收益计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "基于历史真实行情，模拟定期定额投资(DCA)与一次性梭哈买入的收益率对比，制定最优建仓策略。",
    keywords: ["比特币DCA定投收益计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "satoshi-huansuanqi": {
    title: "聪(Satoshi)换算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "聪(Satoshi)、比特币(BTC)、人民币(CNY)、港币(HKD)与美元(USD)实时市场汇率双向即时换算。",
    keywords: ["聪(Satoshi)换算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "konghuang-tanlan-zhishu": {
    title: "比特币恐慌与贪婪指数 — 免费在线加密货币计算工具 | BTCCO",
    description: "基于波动率、市场成交量及社交情绪的多维度加密市场情绪指数(0-100)，提供历史底部反弹信号。",
    keywords: ["比特币恐慌与贪婪指数", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-jianban-daojishi": {
    title: "比特币减半倒计时 — 免费在线加密货币计算工具 | BTCCO",
    description: "2028年第5次比特币减半实时倒计时、当前区块高度及区块奖励下调(3.125降至1.5625 BTC)全景监控。",
    keywords: ["比特币减半倒计时", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-wakuang-shouyi-jisuanqi": {
    title: "比特币挖矿收益计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "输入算力、功耗(W)、电价(kWh)与ASIC矿机成本，实时测算每日挖矿净利润、回本周期及关机币价。",
    keywords: ["比特币挖矿收益计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-roi-touzi-huibaolv-jisuanqi": {
    title: "加密货币ROI投资回报率计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "扣除买卖双向交易手续费，一键测算真实投资净收益率(ROI)、资本倍数及净利润。",
    keywords: ["加密货币ROI投资回报率计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-ziben-lide-shui-jisuanqi": {
    title: "加密货币资本利得税估算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "测算加密资产交易收益、资本利得税率与合理节税策略模拟，支持主流司法管辖区税费估算。",
    keywords: ["加密货币资本利得税估算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "ruguo-dangchu-maile-bitcoin": {
    title: "如果当初买了比特币历史收益测算 — 免费在线加密货币计算工具 | BTCCO",
    description: "模拟从2010年至今任何历史时间点买入比特币至今的投资回报率、累计增值倍数与当前资产价值。",
    keywords: ["如果当初买了比特币历史收益测算", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-qiangping-baocang-jisuanqi": {
    title: "加密货币强平爆仓价格计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "合约与杠杆交易必备工具，精确计算多单与空单在不同杠杆倍数下的强制平仓(爆仓)触发价格。",
    keywords: ["加密货币强平爆仓价格计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-zhiya-shouyi-jisuanqi": {
    title: "加密货币质押(Staking)收益计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "精确测算单利(APR)与复利(APY)、复投周期及验证节点佣金扣除后的真实质押被动收益。",
    keywords: ["加密货币质押(Staking)收益计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-cagr-fuhe-nianhuashouyilv-jisuanqi": {
    title: "比特币CAGR复合年化增长率计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "计算不同持有周期内比特币的复合年化增长率(CAGR)，并与黄金、标普500等传统资产收益深度对比。",
    keywords: ["比特币CAGR复合年化增长率计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-cangwei-guimo-fengxian-guanli-jisuanqi": {
    title: "加密货币仓位规模与风险管理计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "根据账户总资金、单笔最大容忍亏损比例(1-2%)及止损位距离，科学计算最优建仓头寸规模。",
    keywords: ["加密货币仓位规模与风险管理计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-weilai-jiazhi-yuce-jisuanqi": {
    title: "比特币未来价值预测计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "基于不同复合年化增长率预设模型，推演未来5年、10年、20年比特币资产价值复利累积潜力。",
    keywords: ["比特币未来价值预测计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-touzizuhe-shouyi-jisuanqi": {
    title: "加密货币投资组合持仓跟踪计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "无需连接钱包，安全跟踪各币种持仓市值、持仓占比权重、持仓均价与未实现浮动盈亏。",
    keywords: ["加密货币投资组合持仓跟踪计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-fabi-huansuanqi": {
    title: "比特币法定货币实时汇率换算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "比特币与人民币(CNY)、港币(HKD)、美元(USD)、欧元(EUR)等全球主流法币实时汇率双向换算。",
    keywords: ["比特币法定货币实时汇率换算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-danwei-huansuanqi": {
    title: "比特币单位换算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "BTC、mBTC、bits、Satoshi、Finney与Nakamoto全单位实时联动秒级双向换算。",
    keywords: ["比特币单位换算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "suanli-danwei-huansuanqi": {
    title: "比特币全网算力单位换算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "全网算力与矿机算力单位(H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s, ZH/s)实时即时换算。",
    keywords: ["比特币全网算力单位换算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-shouxufei-guji": {
    title: "比特币链上转账手续费估算 — 免费在线加密货币计算工具 | BTCCO",
    description: "根据Mempool内存池实时拥堵程度，提供多档优先级sat/vB费率推荐及法币手续费换算。",
    keywords: ["比特币链上转账手续费估算", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-qianbao-dizhi-geshi-yanzhengqi": {
    title: "比特币钱包地址格式有效性验证器 — 免费在线加密货币计算工具 | BTCCO",
    description: "毫秒级验证Legacy(1...)、SegWit(3...)、Native SegWit(bc1q...)及Taproot(bc1p...)地址格式与校验和。",
    keywords: ["比特币钱包地址格式有效性验证器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-caihong-tubiao": {
    title: "比特币彩虹图估值模型 — 免费在线加密货币计算工具 | BTCCO",
    description: "基于长期对数回归曲线，直观呈现比特币历史超买泡沫区间、合理定投带与极度低估抄底区间。",
    keywords: ["比特币彩虹图估值模型", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-ath-huitiaolv-jisuanqi": {
    title: "比特币历史最高点(ATH)回撤幅度计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "测算比特币自历史峰值(ATH)以来的最大回撤百分比(MDD)，以及重返历史巅峰所需反弹涨幅。",
    keywords: ["比特币历史最高点(ATH)回撤幅度计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-tongzhang-goumailiduizhan-jisuanqi": {
    title: "比特币通货膨胀与法币购买力对冲计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "对比法定货币通胀贬值趋势与比特币2100万枚恒定硬顶的抗通胀与长期实际购买力保值能力。",
    keywords: ["比特币通货膨胀与法币购买力对冲计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-baiwanfuweng-mubiao-jisuanqi": {
    title: "比特币百万富翁目标规划计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "根据未来预期目标价格，反向测算实现100万美元或千万元财富自由净资产所需的BTC储备数量。",
    keywords: ["比特币百万富翁目标规划计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "satoshi-jilei-mubiao-jisuanqi": {
    title: "聪(Satoshi)积累目标规划计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "规划积累100万聪、1000万聪或1个完整比特币(1 BTC)所需的定投周期、每期金额与时间表。",
    keywords: ["聪(Satoshi)积累目标规划计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-jianban-jiage-moxing-jisuanqi": {
    title: "比特币减半周期价格模型计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "基于历届减半周期(2012、2016、2020、2024)的供需冲击倍数，推演下一轮周期潜在峰值与谷底区间。",
    keywords: ["比特币减半周期价格模型计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-ganggan-pnl-shouyi-jisuanqi": {
    title: "加密货币杠杆交易盈亏(PnL)计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "支持2倍至125倍杠杆，精确计算保证金需求、强平爆仓风险阈值、资金费率与目标利润。",
    keywords: ["加密货币杠杆交易盈亏(PnL)计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-atm-shouxufei-jisuanqi": {
    title: "比特币ATM机手续费与溢价计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "解析线下加密货币ATM机购买的隐形点差、服务费率以及相对于主流交易所的真实溢价成本。",
    keywords: ["比特币ATM机手续费与溢价计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-caifu-baifenwei-paiming-jisuanqi": {
    title: "比特币财富持币排名百分位计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "基于链上UTXO地址分布大数据，查询当前持币数量在全球所有比特币持有者中所处的财富百分位层级。",
    keywords: ["比特币财富持币排名百分位计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-bancang-pingjunjia-jisuanqi": {
    title: "加密货币补仓拉低均价计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "在震荡或下跌行情中分批补仓加仓，精确计算最新持仓综合成本价以及解套回本平衡点。",
    keywords: ["加密货币补仓拉低均价计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-xiongshi-dibu-yuce-jisuanqi": {
    title: "比特币熊市底部预测计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "复盘历史4年周期的最大跌幅(-84%、-77%等)，根据周期顶点推算潜在周期筑底强支撑区间。",
    keywords: ["比特币熊市底部预测计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-jiaoyisuo-shouxufei-duibi": {
    title: "全球加密货币交易所手续费对比 — 免费在线加密货币计算工具 | BTCCO",
    description: "全面对比币安(Binance)、OKX、Bybit等主流交易所的Maker挂单与Taker吃单费率及VIP折扣。",
    keywords: ["全球加密货币交易所手续费对比", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-s2f-cuncun-chanchubi-moxing": {
    title: "比特币S2F存量产量比估值模型 — 免费在线加密货币计算工具 | BTCCO",
    description: "基于PlanB提出的Stock-to-Flow稀缺性模型，实时跟踪比特币理论估值通道与减半后供应冲击轨迹。",
    keywords: ["比特币S2F存量产量比估值模型", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "bitcoin-tiqian-tuixiu-fire-jisuanqi": {
    title: "比特币提前退休(FIRE)财务自由计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "结合传统FIRE运动的4%安全提取率与比特币长期复利模型，测算实现提前退休所需BTC储备。",
    keywords: ["比特币提前退休(FIRE)财务自由计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
  "crypto-fenpi-zhiying-take-profit-jisuanqi": {
    title: "加密货币分批止盈(Take Profit)目标规划计算器 — 免费在线加密货币计算工具 | BTCCO",
    description: "多阶梯阶梯式分批止盈(Ladder Exit)策略，精确测算各目标位执行后的加权平均出场价与累计兑现净收益。",
    keywords: ["加密货币分批止盈(Take Profit)目标规划计算器", "比特币计算器", "加密货币计算工具", "区块链工具", "BTCCO 中文", "免费比特币工具"],
  },
};

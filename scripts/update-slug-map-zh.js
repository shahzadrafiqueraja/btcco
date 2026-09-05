const fs = require("fs");

const zhData = {
  "bitcoin-profit-calculator": {
    zhSlug: "bitcoin-shouyi-jisuanqi",
    nameZh: "比特币收益计算器",
    descZh: "实时精确计算比特币交易净收益、投资回报率(ROI)及盈亏(PnL)，全额扣除交易所挂单/吃单手续费。"
  },
  "bitcoin-dca-calculator": {
    zhSlug: "bitcoin-dca-dingtou-jisuanqi",
    nameZh: "比特币DCA定投收益计算器",
    descZh: "基于历史真实行情，模拟定期定额投资(DCA)与一次性梭哈买入的收益率对比，制定最优建仓策略。"
  },
  "satoshi-converter": {
    zhSlug: "satoshi-huansuanqi",
    nameZh: "聪(Satoshi)换算器",
    descZh: "聪(Satoshi)、比特币(BTC)、人民币(CNY)、港币(HKD)与美元(USD)实时市场汇率双向即时换算。"
  },
  "fear-greed-index": {
    zhSlug: "konghuang-tanlan-zhishu",
    nameZh: "比特币恐慌与贪婪指数",
    descZh: "基于波动率、市场成交量及社交情绪的多维度加密市场情绪指数(0-100)，提供历史底部反弹信号。"
  },
  "bitcoin-halving-countdown": {
    zhSlug: "bitcoin-jianban-daojishi",
    nameZh: "比特币减半倒计时",
    descZh: "2028年第5次比特币减半实时倒计时、当前区块高度及区块奖励下调(3.125降至1.5625 BTC)全景监控。"
  },
  "mining-profitability-calculator": {
    zhSlug: "bitcoin-wakuang-shouyi-jisuanqi",
    nameZh: "比特币挖矿收益计算器",
    descZh: "输入算力、功耗(W)、电价(kWh)与ASIC矿机成本，实时测算每日挖矿净利润、回本周期及关机币价。"
  },
  "crypto-roi-calculator": {
    zhSlug: "crypto-roi-touzi-huibaolv-jisuanqi",
    nameZh: "加密货币ROI投资回报率计算器",
    descZh: "扣除买卖双向交易手续费，一键测算真实投资净收益率(ROI)、资本倍数及净利润。"
  },
  "crypto-tax-estimator": {
    zhSlug: "crypto-ziben-lide-shui-jisuanqi",
    nameZh: "加密货币资本利得税估算器",
    descZh: "测算加密资产交易收益、资本利得税率与合理节税策略模拟，支持主流司法管辖区税费估算。"
  },
  "what-if-i-bought-bitcoin": {
    zhSlug: "ruguo-dangchu-maile-bitcoin",
    nameZh: "如果当初买了比特币历史收益测算",
    descZh: "模拟从2010年至今任何历史时间点买入比特币至今的投资回报率、累计增值倍数与当前资产价值。"
  },
  "crypto-liquidation-calculator": {
    zhSlug: "crypto-qiangping-baocang-jisuanqi",
    nameZh: "加密货币强平爆仓价格计算器",
    descZh: "合约与杠杆交易必备工具，精确计算多单与空单在不同杠杆倍数下的强制平仓(爆仓)触发价格。"
  },
  "crypto-staking-calculator": {
    zhSlug: "crypto-zhiya-shouyi-jisuanqi",
    nameZh: "加密货币质押(Staking)收益计算器",
    descZh: "精确测算单利(APR)与复利(APY)、复投周期及验证节点佣金扣除后的真实质押被动收益。"
  },
  "bitcoin-cagr-calculator": {
    zhSlug: "bitcoin-cagr-fuhe-nianhuashouyilv-jisuanqi",
    nameZh: "比特币CAGR复合年化增长率计算器",
    descZh: "计算不同持有周期内比特币的复合年化增长率(CAGR)，并与黄金、标普500等传统资产收益深度对比。"
  },
  "crypto-position-size-calculator": {
    zhSlug: "crypto-cangwei-guimo-fengxian-guanli-jisuanqi",
    nameZh: "加密货币仓位规模与风险管理计算器",
    descZh: "根据账户总资金、单笔最大容忍亏损比例(1-2%)及止损位距离，科学计算最优建仓头寸规模。"
  },
  "bitcoin-future-value-calculator": {
    zhSlug: "bitcoin-weilai-jiazhi-yuce-jisuanqi",
    nameZh: "比特币未来价值预测计算器",
    descZh: "基于不同复合年化增长率预设模型，推演未来5年、10年、20年比特币资产价值复利累积潜力。"
  },
  "crypto-portfolio-calculator": {
    zhSlug: "crypto-touzizuhe-shouyi-jisuanqi",
    nameZh: "加密货币投资组合持仓跟踪计算器",
    descZh: "无需连接钱包，安全跟踪各币种持仓市值、持仓占比权重、持仓均价与未实现浮动盈亏。"
  },
  "bitcoin-currency-converter": {
    zhSlug: "bitcoin-fabi-huansuanqi",
    nameZh: "比特币法定货币实时汇率换算器",
    descZh: "比特币与人民币(CNY)、港币(HKD)、美元(USD)、欧元(EUR)等全球主流法币实时汇率双向换算。"
  },
  "crypto-unit-converter": {
    zhSlug: "crypto-danwei-huansuanqi",
    nameZh: "比特币单位换算器",
    descZh: "BTC、mBTC、bits、Satoshi、Finney与Nakamoto全单位实时联动秒级双向换算。"
  },
  "hash-rate-converter": {
    zhSlug: "suanli-danwei-huansuanqi",
    nameZh: "比特币全网算力单位换算器",
    descZh: "全网算力与矿机算力单位(H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s, ZH/s)实时即时换算。"
  },
  "bitcoin-fee-estimator": {
    zhSlug: "bitcoin-shouxufei-guji",
    nameZh: "比特币链上转账手续费估算",
    descZh: "根据Mempool内存池实时拥堵程度，提供多档优先级sat/vB费率推荐及法币手续费换算。"
  },
  "bitcoin-address-validator": {
    zhSlug: "bitcoin-qianbao-dizhi-geshi-yanzhengqi",
    nameZh: "比特币钱包地址格式有效性验证器",
    descZh: "毫秒级验证Legacy(1...)、SegWit(3...)、Native SegWit(bc1q...)及Taproot(bc1p...)地址格式与校验和。"
  },
  "bitcoin-rainbow-chart": {
    zhSlug: "bitcoin-caihong-tubiao",
    nameZh: "比特币彩虹图估值模型",
    descZh: "基于长期对数回归曲线，直观呈现比特币历史超买泡沫区间、合理定投带与极度低估抄底区间。"
  },
  "bitcoin-ath-calculator": {
    zhSlug: "bitcoin-ath-huitiaolv-jisuanqi",
    nameZh: "比特币历史最高点(ATH)回撤幅度计算器",
    descZh: "测算比特币自历史峰值(ATH)以来的最大回撤百分比(MDD)，以及重返历史巅峰所需反弹涨幅。"
  },
  "bitcoin-inflation-calculator": {
    zhSlug: "bitcoin-tongzhang-goumailiduizhan-jisuanqi",
    nameZh: "比特币通货膨胀与法币购买力对冲计算器",
    descZh: "对比法定货币通胀贬值趋势与比特币2100万枚恒定硬顶的抗通胀与长期实际购买力保值能力。"
  },
  "bitcoin-millionaire-calculator": {
    zhSlug: "bitcoin-baiwanfuweng-mubiao-jisuanqi",
    nameZh: "比特币百万富翁目标规划计算器",
    descZh: "根据未来预期目标价格，反向测算实现100万美元或千万元财富自由净资产所需的BTC储备数量。"
  },
  "bitcoin-sats-goal-calculator": {
    zhSlug: "satoshi-jilei-mubiao-jisuanqi",
    nameZh: "聪(Satoshi)积累目标规划计算器",
    descZh: "规划积累100万聪、1000万聪或1个完整比特币(1 BTC)所需的定投周期、每期金额与时间表。"
  },
  "bitcoin-halving-price-calculator": {
    zhSlug: "bitcoin-jianban-jiage-moxing-jisuanqi",
    nameZh: "比特币减半周期价格模型计算器",
    descZh: "基于历届减半周期(2012、2016、2020、2024)的供需冲击倍数，推演下一轮周期潜在峰值与谷底区间。"
  },
  "crypto-leverage-pnl-calculator": {
    zhSlug: "crypto-ganggan-pnl-shouyi-jisuanqi",
    nameZh: "加密货币杠杆交易盈亏(PnL)计算器",
    descZh: "支持2倍至125倍杠杆，精确计算保证金需求、强平爆仓风险阈值、资金费率与目标利润。"
  },
  "bitcoin-atm-fee-calculator": {
    zhSlug: "bitcoin-atm-shouxufei-jisuanqi",
    nameZh: "比特币ATM机手续费与溢价计算器",
    descZh: "解析线下加密货币ATM机购买的隐形点差、服务费率以及相对于主流交易所的真实溢价成本。"
  },
  "bitcoin-wealth-percentile": {
    zhSlug: "bitcoin-caifu-baifenwei-paiming-jisuanqi",
    nameZh: "比特币财富持币排名百分位计算器",
    descZh: "基于链上UTXO地址分布大数据，查询当前持币数量在全球所有比特币持有者中所处的财富百分位层级。"
  },
  "crypto-average-down-calculator": {
    zhSlug: "crypto-bancang-pingjunjia-jisuanqi",
    nameZh: "加密货币补仓拉低均价计算器",
    descZh: "在震荡或下跌行情中分批补仓加仓，精确计算最新持仓综合成本价以及解套回本平衡点。"
  },
  "bitcoin-bear-market-calculator": {
    zhSlug: "bitcoin-xiongshi-dibu-yuce-jisuanqi",
    nameZh: "比特币熊市底部预测计算器",
    descZh: "复盘历史4年周期的最大跌幅(-84%、-77%等)，根据周期顶点推算潜在周期筑底强支撑区间。"
  },
  "crypto-exchange-fee-calculator": {
    zhSlug: "crypto-jiaoyisuo-shouxufei-duibi",
    nameZh: "全球加密货币交易所手续费对比",
    descZh: "全面对比币安(Binance)、OKX、Bybit等主流交易所的Maker挂单与Taker吃单费率及VIP折扣。"
  },
  "bitcoin-stock-to-flow": {
    zhSlug: "bitcoin-s2f-cuncun-chanchubi-moxing",
    nameZh: "比特币S2F存量产量比估值模型",
    descZh: "基于PlanB提出的Stock-to-Flow稀缺性模型，实时跟踪比特币理论估值通道与减半后供应冲击轨迹。"
  },
  "bitcoin-retirement-calculator": {
    zhSlug: "bitcoin-tiqian-tuixiu-fire-jisuanqi",
    nameZh: "比特币提前退休(FIRE)财务自由计算器",
    descZh: "结合传统FIRE运动的4%安全提取率与比特币长期复利模型，测算实现提前退休所需BTC储备。"
  },
  "crypto-profit-target-calculator": {
    zhSlug: "crypto-fenpi-zhiying-take-profit-jisuanqi",
    nameZh: "加密货币分批止盈(Take Profit)目标规划计算器",
    descZh: "多阶梯阶梯式分批止盈(Ladder Exit)策略，精确测算各目标位执行后的加权平均出场价与累计兑现净收益。"
  }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add zhSlug, nameZh, descZh, categoryZh to ToolSlugMapping interface
if (!content.includes("zhSlug: string;")) {
  content = content.replace(
    "  koSlug: string;\n",
    "  koSlug: string;\n  zhSlug: string;\n"
  );
  content = content.replace(
    "  nameKo: string;\n",
    "  nameKo: string;\n  nameZh: string;\n"
  );
  content = content.replace(
    "  descKo: string;\n",
    "  descKo: string;\n  descZh: string;\n"
  );
  content = content.replace(
    '  categoryKo: "계산기" | "시장 & 시세" | "단위 변환" | "기술 분석";\n',
    '  categoryKo: "계산기" | "시장 & 시세" | "단위 변환" | "기술 분석";\n  categoryZh: "计算器" | "市场行情" | "换算工具" | "技术分析";\n'
  );
}

// 2. Add zh fields to each item in SLUG_MAP
const catZhMap = {
  calculators: "计算器",
  market: "市场行情",
  converters: "换算工具",
  technical: "技术分析"
};

for (const [enSlug, data] of Object.entries(zhData)) {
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
  if (piece.includes("zhSlug:")) continue;

  const catMatch = piece.match(/category:\s*"([^"]+)"/);
  const cat = catMatch ? catMatch[1] : "calculators";
  const catZh = catZhMap[cat] || "计算器";

  const addition = `    zhSlug: "${data.zhSlug}",\n    nameZh: "${data.nameZh}",\n    descZh: "${data.descZh}",\n    categoryZh: "${catZh}",\n`;
  content = content.substring(0, nextObjIdx) + addition + content.substring(nextObjIdx);
}

// 3. Add getMappingByZhSlug
const getMappingByZh = `
export function getMappingByZhSlug(zhSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.zhSlug === zhSlug);
}
`;

if (!content.includes("getMappingByZhSlug")) {
  content = content.replace(
    "export function getMappingByKoSlug",
    getMappingByZh + "\nexport function getMappingByKoSlug"
  );
}

// 4. Add all 18-way bidirectional URL helpers for Chinese (with 17 existing languages)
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
];

let helperFns = "\n// --- Chinese (zh) 18-Way Bidirectional URL Helpers ---\n";

for (const other of existingLangs) {
  // getZhUrlFor<Other>Slug
  helperFns += `export function getZhUrlFor${other.cap}Slug(${other.code}Slug: string): string {
  const m = SLUG_MAP.find((item) => item.${other.getSlug} === ${other.code}Slug);
  return m ? \`/zh/gongju/\${m.zhSlug}\` : "/zh/gongju";
}\n\n`;

  // get<Other>UrlForZhSlug
  helperFns += `export function get${other.cap}UrlForZhSlug(zhSlug: string): string {
  const m = SLUG_MAP.find((item) => item.zhSlug === zhSlug);
  return m ? \`\${"${other.prefix}"}\${m.${other.getSlug}}\` : "${other.prefix.replace(/\/$/, "")}";
}\n\n`;
}

if (!content.includes("getZhUrlForEnSlug")) {
  content += helperFns;
}

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated src/lib/slug-map.ts with Chinese metadata and 18-way bidirectional helpers!");

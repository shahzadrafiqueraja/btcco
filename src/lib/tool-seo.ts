import type { Metadata } from "next";
import { getMappingByEnSlug } from "@/lib/slug-map";

export type ToolSEOMeta = {
  title: string;
  description: string;
  keywords: string[];
  schema: object;
  howToSteps?: string[];
  faqSchema?: { question: string; answer: string }[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadata(slug: string, lang = "en", meta: Pick<ToolSEOMeta, "title" | "description" | "keywords">): Metadata {
  const canonical = `${SITE}/tools/${slug}`;
  const mapping = getMappingByEnSlug(slug);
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
  const arUrl = mapping ? `${SITE}/ar/adawat/${mapping.arSlug}` : `${SITE}/ar/adawat`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
    alternates: {
      canonical,
      languages: {
        en: canonical,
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
        "x-default": canonical,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonical,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      site: "@BTCCOonline",
      creator: "@BTCCOonline",
    },
  };
}

/** Per-tool SEO metadata — title optimised for search intent */
export const TOOL_SEO: Record<string, Pick<ToolSEOMeta, "title" | "description" | "keywords">> = {
  "bitcoin-profit-calculator": {
    title: "Bitcoin Profit Calculator — Free BTC P&L Tool (2025) | BTCCO",
    description: "Calculate your exact Bitcoin profit or loss in seconds. Enter buy price, sell price & investment — get P&L, ROI %, and return multiple instantly. Free, no signup.",
    keywords: ["bitcoin profit calculator", "btc profit calculator", "bitcoin roi calculator", "crypto profit calculator", "bitcoin gains calculator", "btc pnl calculator"],
  },
  "crypto-roi-calculator": {
    title: "Crypto ROI Calculator — Return on Investment | BTCCO",
    description: "Calculate your exact crypto return on investment. Compare ROI across Bitcoin, Ethereum, and altcoins. Free cryptocurrency ROI calculator with net profit and multiple.",
    keywords: ["crypto roi calculator", "cryptocurrency return on investment", "bitcoin roi", "crypto investment calculator", "altcoin roi calculator"],
  },
  "bitcoin-dca-calculator": {
    title: "Bitcoin DCA Calculator — Dollar Cost Average BTC (2025) | BTCCO",
    description: "Calculate your Bitcoin DCA results: how much BTC you'd have accumulated buying $X weekly/monthly. Compare against lump-sum. Free Bitcoin dollar-cost averaging calculator.",
    keywords: ["bitcoin dca calculator", "bitcoin dollar cost average calculator", "btc dca", "crypto dca calculator", "dollar cost averaging bitcoin"],
  },
  "mining-profitability-calculator": {
    title: "Bitcoin Mining Profitability Calculator 2025 | BTCCO",
    description: "Is Bitcoin mining profitable? Enter your hashrate, power cost & electricity price to calculate daily/monthly BTC mining revenue, costs, and break-even. Free tool.",
    keywords: ["bitcoin mining profitability calculator", "btc mining calculator", "crypto mining profitability", "asic mining calculator", "bitcoin miner profit"],
  },
  "bitcoin-future-value-calculator": {
    title: "Bitcoin Future Value Calculator — BTC Price Projections | BTCCO",
    description: "What will Bitcoin be worth in 2025, 2030, 2040? Calculate future BTC value at any growth rate. Free Bitcoin price projection and future value calculator.",
    keywords: ["bitcoin future value calculator", "bitcoin price prediction calculator", "btc future price calculator", "what will bitcoin be worth", "bitcoin 2030 calculator"],
  },
  "crypto-portfolio-calculator": {
    title: "Crypto Portfolio Calculator — Track Your Holdings | BTCCO",
    description: "Calculate your crypto portfolio value, allocation %, profit/loss per coin, and total return. Add multiple coins and track your entire crypto portfolio. Free tool.",
    keywords: ["crypto portfolio calculator", "cryptocurrency portfolio tracker", "bitcoin portfolio value", "crypto holdings calculator", "portfolio allocation calculator"],
  },
  "crypto-tax-estimator": {
    title: "Crypto Tax Calculator — Estimate Capital Gains (2025) | BTCCO",
    description: "Estimate your cryptocurrency capital gains tax. Calculate short-term vs long-term crypto tax by country. Bitcoin tax estimator for US, UK, Australia, and more. Free.",
    keywords: ["crypto tax calculator", "bitcoin capital gains tax", "cryptocurrency tax estimator", "btc tax calculator", "crypto gains tax 2025"],
  },
  "what-if-i-bought-bitcoin": {
    title: "What If I Bought Bitcoin? Historical Returns Calculator | BTCCO",
    description: "What would $1,000 in Bitcoin be worth today? Enter any year from 2010-2023 and see your exact return. Free 'What If I Bought Bitcoin' calculator with milestone data.",
    keywords: ["what if i bought bitcoin", "if i bought bitcoin calculator", "bitcoin historical return calculator", "bitcoin past price calculator", "btc investment return"],
  },
  "crypto-liquidation-calculator": {
    title: "Crypto Liquidation Calculator — Find Your Liquidation Price | BTCCO",
    description: "Calculate your exact crypto liquidation price for long and short positions. Enter leverage, entry price & margin — know your risk before you trade. Free tool.",
    keywords: ["crypto liquidation calculator", "bitcoin liquidation price calculator", "leverage liquidation calculator", "futures liquidation calculator", "crypto leverage calculator"],
  },
  "crypto-staking-calculator": {
    title: "Crypto Staking Calculator — Staking Rewards & APY | BTCCO",
    description: "Calculate your crypto staking rewards with compound interest. Enter APY, amount, and duration for ETH, ADA, SOL, DOT and more. Free staking return calculator.",
    keywords: ["crypto staking calculator", "staking rewards calculator", "ethereum staking calculator", "bitcoin staking apy", "crypto compound interest calculator"],
  },
  "bitcoin-cagr-calculator": {
    title: "Bitcoin CAGR Calculator — Compound Annual Growth Rate | BTCCO",
    description: "Calculate Bitcoin's CAGR between any two dates. Compare BTC compound annual growth rate vs gold, S&P500, real estate. Free Bitcoin CAGR analysis tool.",
    keywords: ["bitcoin cagr calculator", "btc compound annual growth rate", "bitcoin vs s&p 500 calculator", "crypto cagr calculator", "bitcoin annualized return"],
  },
  "crypto-position-size-calculator": {
    title: "Crypto Position Size Calculator — Risk Management | BTCCO",
    description: "Calculate the exact position size for any crypto trade using your risk percentage and stop loss. Risk/reward ratio calculator for Bitcoin and crypto trading. Free.",
    keywords: ["crypto position size calculator", "bitcoin position size calculator", "crypto risk management calculator", "position sizing crypto", "btc trade risk calculator"],
  },
  "bitcoin-inflation-calculator": {
    title: "Bitcoin vs Inflation Calculator — Purchasing Power | BTCCO",
    description: "How has Bitcoin protected against inflation? Compare BTC returns vs USD inflation (CPI) year by year. Free Bitcoin inflation calculator showing real purchasing power.",
    keywords: ["bitcoin inflation calculator", "bitcoin vs inflation", "crypto vs inflation calculator", "btc purchasing power calculator", "bitcoin store of value calculator"],
  },
  "bitcoin-millionaire-calculator": {
    title: "Bitcoin Millionaire Calculator — How Much BTC to Become a Millionaire? | BTCCO",
    description: "How much Bitcoin do you need to become a millionaire? Calculate at any target price (100K, 500K, $1M/BTC). Free Bitcoin millionaire calculator with future price scenarios.",
    keywords: ["bitcoin millionaire calculator", "how much bitcoin to become millionaire", "btc to millionaire", "bitcoin price to be millionaire", "1 million dollar bitcoin calculator"],
  },
  "bitcoin-sats-goal-calculator": {
    title: "Bitcoin Sats Goal Calculator — Accumulate Satoshis | BTCCO",
    description: "Set your sats accumulation goal and see how many months to reach it. Calculate sats milestones from 100K to 100M satoshis. Free Bitcoin sats calculator.",
    keywords: ["bitcoin sats calculator", "satoshi accumulation calculator", "sats goal calculator", "bitcoin satoshi calculator", "how to accumulate sats"],
  },
  "bitcoin-halving-price-calculator": {
    title: "Bitcoin Halving Price Calculator — Post-Halving Returns | BTCCO",
    description: "What was Bitcoin's price after each halving? Calculate historical post-halving returns and project the next cycle. Free Bitcoin halving price prediction calculator.",
    keywords: ["bitcoin halving price calculator", "bitcoin halving prediction", "btc post halving price", "bitcoin halving cycle calculator", "bitcoin halving return calculator"],
  },
  "crypto-leverage-pnl-calculator": {
    title: "Crypto Leverage P&L Calculator — Leveraged Trading Returns | BTCCO",
    description: "Calculate profit and loss for leveraged crypto positions. Long/short P&L with leverage, entry/exit prices, and funding rates. Free crypto leverage calculator.",
    keywords: ["crypto leverage calculator", "bitcoin leverage pnl calculator", "leveraged trading calculator", "crypto futures calculator", "btc leverage profit calculator"],
  },
  "bitcoin-atm-fee-calculator": {
    title: "Bitcoin ATM Fee Calculator — How Much BTC Do You Get? | BTCCO",
    description: "Calculate exactly how much Bitcoin you get from a Bitcoin ATM after fees. Compare ATM costs vs Coinbase, Binance. Free Bitcoin ATM fee calculator for 2025.",
    keywords: ["bitcoin atm fee calculator", "bitcoin atm fees", "how much does bitcoin atm charge", "btc atm calculator", "bitcoin atm vs exchange fees"],
  },
  "bitcoin-wealth-percentile": {
    title: "Bitcoin Wealth Percentile Calculator — Where Do You Rank? | BTCCO",
    description: "Are you in the top 1% of Bitcoin holders? Find out your global percentile ranking. See how rare your BTC stack is. Free Bitcoin wealth percentile calculator.",
    keywords: ["bitcoin wealth percentile", "how many people own bitcoin", "bitcoin holder ranking", "btc percentile calculator", "rare bitcoin holder", "top bitcoin holders"],
  },
  "crypto-average-down-calculator": {
    title: "Crypto Average Down Calculator — Cost Basis & Break-Even | BTCCO",
    description: "Calculate your crypto cost basis across multiple purchases. Find your exact break-even price after averaging down. Free crypto average down calculator — what Koinly charges $199/year for.",
    keywords: ["crypto average down calculator", "bitcoin cost basis calculator", "average down calculator crypto", "crypto break even calculator", "btc average price calculator"],
  },
  "bitcoin-bear-market-calculator": {
    title: "Bitcoin Bear Market Calculator — How Low Can BTC Go? | BTCCO",
    description: "How low could Bitcoin drop in the next bear market? Calculate potential bottoms based on all 4 historical crashes (-94%, -86%, -84%, -77%). Free bear market calculator.",
    keywords: ["bitcoin bear market calculator", "how low will bitcoin go", "bitcoin crash calculator", "btc bottom calculator", "bitcoin drawdown calculator", "bitcoin bear market history"],
  },
  "crypto-exchange-fee-calculator": {
    title: "Crypto Exchange Fee Comparison 2025 — Coinbase vs Binance vs Kraken | BTCCO",
    description: "Compare crypto exchange fees side by side. How much BTC do you get at Coinbase vs Binance vs Kraken? Find the cheapest exchange for your purchase. Free fee comparison tool.",
    keywords: ["crypto exchange fee comparison", "coinbase vs binance fees", "cheapest crypto exchange", "lowest crypto trading fees", "crypto exchange fee calculator 2025"],
  },
  "bitcoin-stock-to-flow": {
    title: "Bitcoin Stock-to-Flow Calculator — S2F Price Model | BTCCO",
    description: "Calculate Bitcoin's Stock-to-Flow ratio and model price. See PlanB's S2F prediction for 2025-2032. Historical accuracy data included. Free Bitcoin S2F calculator.",
    keywords: ["bitcoin stock to flow calculator", "btc s2f model", "planb stock to flow", "bitcoin s2f price prediction", "bitcoin scarcity model", "stock to flow ratio bitcoin"],
  },
  "bitcoin-retirement-calculator": {
    title: "Bitcoin Retirement Calculator — Plan Your Crypto Retirement | BTCCO",
    description: "How much Bitcoin will you have at retirement? Calculate DCA accumulation, retirement portfolio value, and monthly passive income (4% rule). Free Bitcoin retirement planner.",
    keywords: ["bitcoin retirement calculator", "crypto retirement calculator", "bitcoin retirement planning", "invest in bitcoin for retirement", "btc retirement savings calculator"],
  },
  "crypto-profit-target-calculator": {
    title: "Crypto Profit Target Calculator — What Price Do I Need? | BTCCO",
    description: "What price does Bitcoin need to reach to hit your profit goal? Reverse crypto profit calculator — enter your target gain and get the exact exit price needed. Free tool.",
    keywords: ["crypto profit target calculator", "bitcoin price target calculator", "what price to make profit bitcoin", "btc profit goal calculator", "reverse crypto calculator"],
  },
  "satoshi-converter": {
    title: "Satoshi Converter — Convert BTC to Sats to USD (2025) | BTCCO",
    description: "Convert between Bitcoin, Satoshi (sats), mBTC, and USD instantly. Live BTC price. 1 BTC = 100,000,000 satoshis. Free satoshi converter with all crypto units.",
    keywords: ["satoshi converter", "btc to satoshi converter", "satoshi to usd", "bitcoin satoshi calculator", "sats converter", "satoshi to btc", "how many satoshi in bitcoin"],
  },
  "bitcoin-currency-converter": {
    title: "Bitcoin Currency Converter — BTC to USD, EUR, GBP & 100+ Currencies | BTCCO",
    description: "Convert Bitcoin to any world currency with live exchange rates. BTC to USD, EUR, GBP, PKR, INR, AED and 100+ currencies. Free live Bitcoin currency converter.",
    keywords: ["bitcoin currency converter", "btc to usd converter", "bitcoin to euro converter", "btc to gbp", "bitcoin price converter", "live bitcoin exchange rate"],
  },
  "crypto-unit-converter": {
    title: "Crypto Unit Converter — BTC, ETH, Wei, Gwei & More | BTCCO",
    description: "Convert between all crypto units: BTC, mBTC, Satoshi, ETH, Gwei, Wei, and more. Free cryptocurrency unit converter with live prices. Instant conversion.",
    keywords: ["crypto unit converter", "bitcoin unit converter", "satoshi to btc converter", "gwei to eth converter", "wei converter", "crypto denomination converter"],
  },
  "hash-rate-converter": {
    title: "Hash Rate Converter — TH/s to GH/s to PH/s Calculator | BTCCO",
    description: "Convert between hash rate units: H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s. Free mining hash rate converter for Bitcoin and crypto mining calculations.",
    keywords: ["hash rate converter", "bitcoin hash rate calculator", "ths to ghs converter", "mining hash rate units", "crypto hash rate conversion"],
  },
  "fear-greed-index": {
    title: "Bitcoin Fear & Greed Index — Live Crypto Market Sentiment | BTCCO",
    description: "Live Bitcoin Fear & Greed Index with historical data. See today's crypto market sentiment score (0-100), trend analysis, and what each level means for Bitcoin price.",
    keywords: ["bitcoin fear greed index", "crypto fear greed index", "bitcoin market sentiment", "crypto sentiment indicator", "bitcoin greed index today"],
  },
  "bitcoin-halving-countdown": {
    title: "Bitcoin Halving Countdown 2028 — Days Until Next BTC Halving | BTCCO",
    description: "How many days until the next Bitcoin halving? Live countdown to the 2028 Bitcoin halving with estimated date, block countdown, and price history of past halvings.",
    keywords: ["bitcoin halving countdown", "next bitcoin halving 2028", "btc halving date", "bitcoin halving timer", "when is next bitcoin halving", "bitcoin block halving countdown"],
  },
  "bitcoin-rainbow-chart": {
    title: "Bitcoin Rainbow Chart — BTC Price Band Analysis | BTCCO",
    description: "Interactive Bitcoin Rainbow Chart showing where BTC price sits in its historical logarithmic trend bands. Is Bitcoin cheap, fair value, or expensive right now? Free tool.",
    keywords: ["bitcoin rainbow chart", "btc rainbow chart", "bitcoin price band", "bitcoin logarithmic regression", "bitcoin valuation chart", "bitcoin cheap expensive indicator"],
  },
  "bitcoin-ath-calculator": {
    title: "Bitcoin ATH Calculator — Distance from All-Time High | BTCCO",
    description: "How far is Bitcoin from its all-time high? Calculate % down from ATH, how much it needs to recover, and what investment at any past ATH would be worth today. Free tool.",
    keywords: ["bitcoin ath calculator", "bitcoin all time high calculator", "btc distance from ath", "bitcoin ath recovery calculator", "bitcoin peak price calculator"],
  },
  "bitcoin-fee-estimator": {
    title: "Bitcoin Transaction Fee Estimator — Live Mempool Fees | BTCCO",
    description: "Live Bitcoin transaction fee estimator with current mempool data. Get recommended sat/vbyte fees for slow, medium, and fast confirmation. Free Bitcoin fee calculator.",
    keywords: ["bitcoin fee estimator", "bitcoin transaction fee calculator", "btc mempool fee", "bitcoin sat per byte", "current bitcoin fees", "bitcoin network fee"],
  },
  "bitcoin-address-validator": {
    title: "Bitcoin Address Validator — Check BTC Address Format | BTCCO",
    description: "Validate any Bitcoin address format instantly. Supports Legacy (P2PKH), SegWit (P2SH, Bech32, P2WPKH), and Taproot (P2TR) addresses. Free Bitcoin address checker.",
    keywords: ["bitcoin address validator", "btc address checker", "bitcoin address format", "validate bitcoin address", "bitcoin address verification", "bech32 validator"],
  },
};

export function buildWebAppSchema(slug: string, meta: Pick<ToolSEOMeta, "title" | "description">, lang = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": meta.title.split("—")[0].trim(),
    "description": meta.description,
    "url": `${SITE}/tools/${slug}`,
    "applicationCategory": "FinanceApplication",
    "operatingSystem": "Web Browser",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "provider": { "@type": "Organization", "name": SITE_NAME, "url": SITE },
    "isAccessibleForFree": true,
    "browserRequirements": "Requires JavaScript",
  };
}

export function buildBreadcrumbSchema(slug: string, toolName: string, lang = "en") {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE}` },
      { "@type": "ListItem", "position": 2, "name": "Tools", "item": `${SITE}/tools` },
      { "@type": "ListItem", "position": 3, "name": toolName, "item": `${SITE}/tools/${slug}` },
    ],
  };
}

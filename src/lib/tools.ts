import { type Lang, supportedLangs } from "@/lib/i18n";

export interface ToolMeta {
  slug: string;
  icon: string;
  category: "calculators" | "market" | "converters" | "technical";
  searchVolume: "high" | "medium" | "low";
  isNew?: boolean;
}

// All tool metadata — slugs match route folders
export const tools: ToolMeta[] = [
  // Calculators
  { slug: "bitcoin-profit-calculator", icon: "💰", category: "calculators", searchVolume: "high" },
  { slug: "crypto-roi-calculator", icon: "📈", category: "calculators", searchVolume: "high" },
  { slug: "bitcoin-dca-calculator", icon: "📅", category: "calculators", searchVolume: "high" },
  { slug: "mining-profitability-calculator", icon: "⛏️", category: "calculators", searchVolume: "high" },
  { slug: "bitcoin-future-value-calculator", icon: "🔮", category: "calculators", searchVolume: "medium" },
  { slug: "crypto-portfolio-calculator", icon: "💼", category: "calculators", searchVolume: "medium" },
  { slug: "crypto-tax-estimator", icon: "🧾", category: "calculators", searchVolume: "high" },
  // New high-value tools
  { slug: "what-if-i-bought-bitcoin", icon: "🤑", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "crypto-liquidation-calculator", icon: "💧", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "crypto-staking-calculator", icon: "🏦", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "bitcoin-cagr-calculator", icon: "📊", category: "calculators", searchVolume: "medium", isNew: true },
  { slug: "crypto-position-size-calculator", icon: "🎯", category: "calculators", searchVolume: "medium", isNew: true },
  { slug: "bitcoin-inflation-calculator", icon: "📉", category: "market", searchVolume: "medium", isNew: true },
  // Untapped high-demand tools
  { slug: "bitcoin-millionaire-calculator", icon: "💎", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "bitcoin-sats-goal-calculator", icon: "⚡", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "bitcoin-halving-price-calculator", icon: "📈", category: "market", searchVolume: "high", isNew: true },
  { slug: "crypto-leverage-pnl-calculator", icon: "⚡", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "bitcoin-atm-fee-calculator", icon: "🏧", category: "calculators", searchVolume: "medium", isNew: true },
  // Final untapped batch
  { slug: "bitcoin-wealth-percentile", icon: "🏆", category: "market", searchVolume: "high", isNew: true },
  { slug: "crypto-average-down-calculator", icon: "📉", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "bitcoin-bear-market-calculator", icon: "🐻", category: "market", searchVolume: "high", isNew: true },
  { slug: "crypto-exchange-fee-calculator", icon: "🏦", category: "calculators", searchVolume: "high", isNew: true },
  { slug: "bitcoin-stock-to-flow", icon: "🔮", category: "market", searchVolume: "high", isNew: true },
  { slug: "bitcoin-retirement-calculator", icon: "🎯", category: "calculators", searchVolume: "medium", isNew: true },
  { slug: "crypto-profit-target-calculator", icon: "💰", category: "calculators", searchVolume: "medium", isNew: true },
  // Converters
  { slug: "satoshi-converter", icon: "₿", category: "converters", searchVolume: "high" },
  { slug: "bitcoin-currency-converter", icon: "💱", category: "converters", searchVolume: "high" },
  { slug: "crypto-unit-converter", icon: "🔄", category: "converters", searchVolume: "medium" },
  { slug: "hash-rate-converter", icon: "💻", category: "converters", searchVolume: "medium" },
  // Market Analysis
  { slug: "fear-greed-index", icon: "😱", category: "market", searchVolume: "high" },
  { slug: "bitcoin-halving-countdown", icon: "⏰", category: "market", searchVolume: "high" },
  { slug: "bitcoin-rainbow-chart", icon: "🌈", category: "market", searchVolume: "medium" },
  { slug: "bitcoin-ath-calculator", icon: "🏆", category: "market", searchVolume: "medium" },
  // Technical
  { slug: "bitcoin-fee-estimator", icon: "⚡", category: "technical", searchVolume: "high" },
  { slug: "bitcoin-address-validator", icon: "✅", category: "technical", searchVolume: "medium" },
];

// Tool names and descriptions per language
export const toolContent: Record<string, Record<Lang, { name: string; description: string; shortDesc: string }>> = {
  "bitcoin-profit-calculator": {
    en: { name: "Bitcoin Profit Calculator", description: "Calculate your Bitcoin profit or loss based on buy price, sell price, and investment amount. Includes fees.", shortDesc: "Calculate BTC profit/loss instantly" },
  },
  "crypto-roi-calculator": {
    en: { name: "Crypto ROI Calculator", description: "Calculate your Return on Investment for any cryptocurrency. Enter initial and current value to see ROI %.", shortDesc: "Calculate crypto investment ROI %" },
  },
  "bitcoin-dca-calculator": {
    en: { name: "Bitcoin DCA Calculator", description: "Simulate Dollar Cost Averaging into Bitcoin. See how regular investments would have performed over time.", shortDesc: "Simulate BTC DCA strategy results" },
  },
  "mining-profitability-calculator": {
    en: { name: "Mining Profitability Calculator", description: "Calculate Bitcoin mining profitability. Enter hashrate, power consumption, and electricity cost.", shortDesc: "Check if Bitcoin mining is profitable" },
  },
  "bitcoin-future-value-calculator": {
    en: { name: "Bitcoin Future Value Calculator", description: "Project the future value of your Bitcoin holdings. Enter target BTC price and see how much your investment grows.", shortDesc: "Project future BTC portfolio value" },
  },
  "crypto-portfolio-calculator": {
    en: { name: "Crypto Portfolio Calculator", description: "Calculate total portfolio value across multiple cryptocurrencies with live prices.", shortDesc: "Calculate multi-coin portfolio value" },
  },
  "crypto-tax-estimator": {
    en: { name: "Crypto Tax Estimator", description: "Estimate your cryptocurrency capital gains tax. Calculate short-term and long-term tax liabilities for free.", shortDesc: "Estimate crypto capital gains tax free" },
  },
  "satoshi-converter": {
    en: { name: "Satoshi Converter", description: "Convert between Satoshi, Bitcoin (BTC), and fiat currencies in real-time. 1 BTC = 100,000,000 Satoshis.", shortDesc: "Convert Satoshi to BTC, USD, PKR, INR" },
  },
  "bitcoin-currency-converter": {
    en: { name: "Bitcoin Currency Converter", description: "Convert Bitcoin to USD, EUR, GBP, PKR, INR, AED and more with live rates from CoinGecko.", shortDesc: "Live BTC to any currency converter" },
  },
  "crypto-unit-converter": {
    en: { name: "Crypto Unit Converter", description: "Convert between BTC, mBTC (millibitcoin), μBTC (microbitcoin), bits, and Satoshi instantly.", shortDesc: "Convert BTC units: mBTC, bits, Sats" },
  },
  "hash-rate-converter": {
    en: { name: "Hash Rate Converter", description: "Convert between mining hash rate units: H/s, KH/s, MH/s, GH/s, TH/s, PH/s, EH/s.", shortDesc: "Convert hash rate units easily" },
  },
  "fear-greed-index": {
    en: { name: "Fear & Greed Index", description: "Live Bitcoin and crypto Fear & Greed Index. Understand current market sentiment and what it means for your investments.", shortDesc: "Live crypto Fear & Greed Index" },
  },
  "bitcoin-halving-countdown": {
    en: { name: "Bitcoin Halving Countdown", description: "Live countdown to the next Bitcoin halving event. Block rewards halve every 210,000 blocks (~4 years).", shortDesc: "Next Bitcoin halving countdown timer" },
  },
  "bitcoin-rainbow-chart": {
    en: { name: "Bitcoin Rainbow Chart", description: "Visualize Bitcoin's price position on the Rainbow Chart. See if BTC is cheap or expensive based on historical cycles.", shortDesc: "BTC Rainbow Chart price position" },
  },
  "bitcoin-ath-calculator": {
    en: { name: "Bitcoin ATH Calculator", description: "See how far Bitcoin is from its All-Time High and calculate potential returns if BTC reaches new ATH levels.", shortDesc: "BTC distance from ATH calculator" },
  },
  "bitcoin-fee-estimator": {
    en: { name: "Bitcoin Fee Estimator", description: "Get real-time Bitcoin transaction fee recommendations. Fast, Standard, and Economy sat/vByte rates from Mempool.space.", shortDesc: "Real-time BTC transaction fee estimator" },
  },
  "bitcoin-address-validator": {
    en: { name: "Bitcoin Address Validator", description: "Validate any Bitcoin address format — Legacy (P2PKH), SegWit (P2SH, P2WPKH), and Taproot (P2TR).", shortDesc: "Validate Bitcoin address format" },
  },
  "what-if-i-bought-bitcoin": {
    en: { name: "What If I Bought Bitcoin?", description: "Calculate how much money you would have today if you had bought Bitcoin at any past date. See your hypothetical returns.", shortDesc: "See returns if you bought BTC earlier" },
  },
  "crypto-liquidation-calculator": {
    en: { name: "Crypto Liquidation Calculator", description: "Calculate your crypto futures liquidation price based on entry price, leverage, and position size. Avoid getting liquidated.", shortDesc: "Find your futures liquidation price" },
  },
  "crypto-staking-calculator": {
    en: { name: "Crypto Staking Calculator", description: "Calculate your staking and compound interest earnings for any cryptocurrency. See daily, monthly, and yearly returns.", shortDesc: "Calculate crypto staking rewards" },
  },
  "bitcoin-cagr-calculator": {
    en: { name: "Bitcoin CAGR Calculator", description: "Calculate Bitcoin's Compound Annual Growth Rate (CAGR) between any two dates. Compare BTC performance to stocks and gold.", shortDesc: "Calculate Bitcoin's annual growth rate" },
  },
  "crypto-position-size-calculator": {
    en: { name: "Crypto Position Size Calculator", description: "Calculate the ideal position size for any crypto trade based on your account size and risk tolerance. Manage risk like a pro.", shortDesc: "Calculate safe crypto position size" },
  },
  "bitcoin-inflation-calculator": {
    en: { name: "Bitcoin vs Inflation Calculator", description: "Compare Bitcoin's purchasing power against US Dollar inflation (CPI). See how BTC preserved value vs fiat currency.", shortDesc: "Compare BTC vs USD inflation" },
  },
  "bitcoin-millionaire-calculator": {
    en: { name: "Bitcoin Millionaire Calculator", description: "How much Bitcoin do you need to become a millionaire? Calculate exactly how many BTC you need at any price target.", shortDesc: "How much BTC to reach $1 million?" },
  },
  "bitcoin-sats-goal-calculator": {
    en: { name: "Bitcoin Sats Stack Calculator", description: "How long until you own 1 full Bitcoin? Track your sats stacking timeline and see all milestones: 1M, 10M, 100M sats.", shortDesc: "Calculate your path to 1 full Bitcoin" },
  },
  "bitcoin-halving-price-calculator": {
    en: { name: "Bitcoin Post-Halving Price Calculator", description: "Calculate potential Bitcoin prices after the next halving based on historical multipliers. See what your holdings could be worth.", shortDesc: "Bitcoin price prediction after halving" },
  },
  "crypto-leverage-pnl-calculator": {
    en: { name: "Crypto Leverage P&L Calculator", description: "Calculate exact profit and loss for leveraged crypto futures trades. Know your P&L before entering any position.", shortDesc: "Calculate leveraged trade profit/loss" },
  },
  "bitcoin-atm-fee-calculator": {
    en: { name: "Bitcoin ATM Fee Calculator", description: "Calculate exactly how much Bitcoin you get from a Bitcoin ATM after fees. Compare ATM costs vs exchange fees.", shortDesc: "Calculate Bitcoin ATM fees vs exchange" },
  },
  "bitcoin-wealth-percentile": {
    en: { name: "Bitcoin Wealth Percentile Calculator", description: "Find out how rare your Bitcoin holdings are. See what percentage of global Bitcoin holders you outrank.", shortDesc: "Where do you rank among Bitcoin holders?" },
  },
  "crypto-average-down-calculator": {
    en: { name: "Crypto Average Down Calculator", description: "Calculate your new average cost basis when buying more crypto at a lower price. Find your break-even price after averaging down.", shortDesc: "Calculate crypto cost basis & break-even" },
  },
  "bitcoin-bear-market-calculator": {
    en: { name: "Bitcoin Bear Market Calculator", description: "Calculate how low Bitcoin could drop in a bear market based on historical drawdowns. See recovery timelines and potential bottoms.", shortDesc: "Calculate Bitcoin bear market bottom" },
  },
  "crypto-exchange-fee-calculator": {
    en: { name: "Crypto Exchange Fee Comparison", description: "Compare crypto exchange fees across Coinbase, Binance, Kraken, and more. Find which exchange gives you the most Bitcoin for your money.", shortDesc: "Compare Coinbase vs Binance vs Kraken fees" },
  },
  "bitcoin-stock-to-flow": {
    en: { name: "Bitcoin Stock-to-Flow Calculator", description: "Calculate Bitcoin price predictions using the Stock-to-Flow (S2F) model. See projected BTC prices for 2025, 2026, 2027, and beyond.", shortDesc: "Bitcoin S2F price prediction model" },
  },
  "bitcoin-retirement-calculator": {
    en: { name: "Bitcoin Retirement Calculator", description: "Calculate how much Bitcoin you could accumulate by retirement by investing a fixed monthly amount. Plan your crypto retirement strategy.", shortDesc: "Plan your Bitcoin retirement savings" },
  },
  "crypto-profit-target-calculator": {
    en: { name: "Crypto Profit Target Calculator", description: "What price does Bitcoin need to reach for you to hit your profit goal? Calculate the exact target price needed to make any amount.", shortDesc: "What BTC price gives me my target profit?" },
  },
};

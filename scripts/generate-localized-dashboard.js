const fs = require('fs');

const fileContent = `"use client";

import { useState, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";

// ── RSI from closing prices ──────────────────────────────────────────────────
function calcRSI(closes: number[], period = 14): number {
  if (closes.length < period + 1) return 50;
  let gains = 0, losses = 0;
  for (let i = closes.length - period; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) gains += diff;
    else losses += Math.abs(diff);
  }
  const avgGain = gains / period;
  const avgLoss = losses / period;
  if (avgLoss === 0) return 100;
  const rs = avgGain / avgLoss;
  return 100 - (100 / (1 + rs));
}

// ── Multi-language Dictionary ────────────────────────────────────────────────
interface DashboardTexts {
  title: string;
  live: string;
  updated: string;
  refresh: string;
  btcPrice: string;
  athDist: string;
  overallSignal: string;
  signalBasis: string;
  signals: {
    strongBuy: string;
    buy: string;
    neutral: string;
    sell: string;
    strongSell: string;
  };
  fgIndex: string;
  marketSentiment: string;
  extremeFear: string;
  extremeGreed: string;
  fgLabels: {
    extremeFear: string;
    fear: string;
    neutral: string;
    greed: string;
    extremeGreed: string;
  };
  rsiLabels: {
    oversold: string;
    slightlyOversold: string;
    neutral: string;
    slightlyOverbought: string;
    overbought: string;
  };
  techSignals: string;
  rsi14: string;
  mom24h: string;
  momStrongBull: string;
  momStrongBear: string;
  momMod: string;
  trend7d: string;
  trendStrongUp: string;
  trendStrongDown: string;
  trendConsol: string;
  volume24h: string;
  volAboveAvg: string;
  volBelowAvg: string;
  fundSignals: string;
  nextHalving: string;
  days: string;
  halvingSub: string;
  s2fRatio: string;
  s2fSub: string;
  btcDom: string;
  domHigh: string;
  domLow: string;
  mktCap: string;
  mktCapHigh: string;
  mktCapGrow: string;
  keyLevels: string;
  resistance: string;
  sellZone: string;
  support: string;
  buyZone: string;
  high14d: string;
  recentPeak: string;
  low14d: string;
  recentBottom: string;
  current: string;
  disclaimerTitle: string;
  disclaimerText: string;
}

const DASHBOARD_I18N: Record<string, DashboardTexts> = {
  en: {
    title: "BTC MARKET ANALYSIS DASHBOARD",
    live: "LIVE",
    updated: "Updated",
    refresh: "Refresh",
    btcPrice: "Bitcoin Price",
    athDist: "from ATH",
    overallSignal: "Overall Signal",
    signalBasis: "Based on technical + fundamental analysis",
    signals: { strongBuy: "STRONG BUY", buy: "BUY", neutral: "NEUTRAL", sell: "SELL", strongSell: "STRONG SELL" },
    fgIndex: "Fear & Greed Index",
    marketSentiment: "Market sentiment",
    extremeFear: "Extreme Fear",
    extremeGreed: "Extreme Greed",
    fgLabels: { extremeFear: "Extreme Fear", fear: "Fear", neutral: "Neutral", greed: "Greed", extremeGreed: "Extreme Greed" },
    rsiLabels: { oversold: "Oversold — Bullish signal", slightlyOversold: "Slightly oversold", neutral: "Neutral zone", slightlyOverbought: "Slightly overbought", overbought: "Overbought — Caution" },
    techSignals: "📈 Technical Signals",
    rsi14: "RSI (14-day)",
    mom24h: "24h Momentum",
    momStrongBull: "Strong bullish momentum",
    momStrongBear: "Strong bearish momentum",
    momMod: "Moderate momentum",
    trend7d: "7d Trend",
    trendStrongUp: "Strong uptrend",
    trendStrongDown: "Strong downtrend",
    trendConsol: "Sideways / consolidation",
    volume24h: "Volume (24h)",
    volAboveAvg: "Above average — high activity",
    volBelowAvg: "Below average",
    fundSignals: "🔗 Fundamental Signals",
    nextHalving: "Next Halving",
    days: "days",
    halvingSub: "Apr 2028 — supply cut by 50%",
    s2fRatio: "Stock-to-Flow Ratio",
    s2fSub: "S2F model price: ~$288K",
    btcDom: "BTC Dominance",
    domHigh: "High — altcoins lagging",
    domLow: "Lower — alt season possible",
    mktCap: "Market Cap",
    mktCapHigh: "Above $1.5T — institutional level",
    mktCapGrow: "Growing",
    keyLevels: "🎯 Key Price Levels (14-Day Range)",
    resistance: "🔴 Resistance",
    sellZone: "Sell pressure zone",
    support: "🟢 Support",
    buyZone: "Buy zone",
    high14d: "📈 14d High",
    recentPeak: "Recent peak",
    low14d: "📉 14d Low",
    recentBottom: "Recent bottom",
    current: "Current",
    disclaimerTitle: "Educational analysis only.",
    disclaimerText: "This dashboard uses publicly available data (CoinGecko, Alternative.me) to calculate technical indicators. It is NOT financial advice and should not be used as the sole basis for any investment decision. Crypto markets are highly volatile. Always do your own research.",
  },
  es: {
    title: "PANEL DE ANÁLISIS DE MERCADO DE BITCOIN",
    live: "EN VIVO",
    updated: "Actualizado",
    refresh: "Actualizar",
    btcPrice: "Precio de Bitcoin",
    athDist: "desde ATH",
    overallSignal: "Señal General",
    signalBasis: "Basado en análisis técnico y fundamental",
    signals: { strongBuy: "COMPRA FUERTE", buy: "COMPRA", neutral: "NEUTRAL", sell: "VENTA", strongSell: "VENTA FUERTE" },
    fgIndex: "Índice de Miedo y Codicia",
    marketSentiment: "Sentimiento del mercado",
    extremeFear: "Miedo Extremo",
    extremeGreed: "Codicia Extrema",
    fgLabels: { extremeFear: "Miedo Extremo", fear: "Miedo", neutral: "Neutral", greed: "Codicia", extremeGreed: "Codicia Extrema" },
    rsiLabels: { oversold: "Sobrevendido — Señal alcista", slightlyOversold: "Ligeramente sobrevendido", neutral: "Zona neutral", slightlyOverbought: "Ligeramente sobrecomprado", overbought: "Sobrecomprado — Precaución" },
    techSignals: "📈 Señales Técnicas",
    rsi14: "RSI (14 días)",
    mom24h: "Momento 24h",
    momStrongBull: "Fuerte impulso alcista",
    momStrongBear: "Fuerte impulso bajista",
    momMod: "Momento moderado",
    trend7d: "Tendencia 7d",
    trendStrongUp: "Fuerte tendencia alcista",
    trendStrongDown: "Fuerte tendencia bajista",
    trendConsol: "Lateral / consolidación",
    volume24h: "Volumen (24h)",
    volAboveAvg: "Superior al promedio — alta actividad",
    volBelowAvg: "Inferior al promedio",
    fundSignals: "🔗 Señales Fundamentales",
    nextHalving: "Próximo Halving",
    days: "días",
    halvingSub: "Abril 2028 — emisión reducida al 50%",
    s2fRatio: "Ratio Stock-to-Flow",
    s2fSub: "Precio modelo S2F: ~$288K USD",
    btcDom: "Dominancia de BTC",
    domHigh: "Alta — altcoins rezagadas",
    domLow: "Baja — temporada de altcoins",
    mktCap: "Capitalización de Mercado",
    mktCapHigh: "Superior a $1.5T — institucional",
    mktCapGrow: "En crecimiento",
    keyLevels: "🎯 Niveles Clave de Precio (Rango de 14 Días)",
    resistance: "🔴 Resistencia",
    sellZone: "Presión vendedora",
    support: "🟢 Soporte",
    buyZone: "Zona de compra",
    high14d: "📈 Máximo 14d",
    recentPeak: "Pico reciente",
    low14d: "📉 Mínimo 14d",
    recentBottom: "Suelo reciente",
    current: "Actual",
    disclaimerTitle: "Solo para fines educativos y analíticos.",
    disclaimerText: "Este panel procesa datos públicos en vivo (CoinGecko, Alternative.me) para calcular indicadores técnicos cuantitativos. NO constituye asesoramiento financiero ni recomendación de inversión. Gestiona siempre tu propio riesgo.",
  },
  de: {
    title: "BITCOIN-MARKTANALYSE-DASHBOARD",
    live: "LIVE",
    updated: "Aktualisiert",
    refresh: "Aktualisieren",
    btcPrice: "Bitcoin-Kurs",
    athDist: "vom ATH",
    overallSignal: "Gesamtsignal",
    signalBasis: "Basierend auf technischer + fundamentaler Analyse",
    signals: { strongBuy: "STARKER KAUF", buy: "KAUF", neutral: "NEUTRAL", sell: "VERKAUF", strongSell: "STARKER VERKAUF" },
    fgIndex: "Fear & Greed Index",
    marketSentiment: "Marktstimmung",
    extremeFear: "Extreme Angst",
    extremeGreed: "Extreme Gier",
    fgLabels: { extremeFear: "Extreme Angst", fear: "Angst", neutral: "Neutral", greed: "Gier", extremeGreed: "Extreme Gier" },
    rsiLabels: { oversold: "Überverkauft — Kaufsignal", slightlyOversold: "Leicht überverkauft", neutral: "Neutrale Zone", slightlyOverbought: "Leicht überkauft", overbought: "Überkauft — Vorsicht" },
    techSignals: "📈 Technische Signale",
    rsi14: "RSI (14 Tage)",
    mom24h: "24h-Momentum",
    momStrongBull: "Starkes Aufwärtsmomentum",
    momStrongBear: "Starkes Abwärtsmomentum",
    momMod: "Moderates Momentum",
    trend7d: "7d-Trend",
    trendStrongUp: "Starker Aufwärtstrend",
    trendStrongDown: "Starker Abwärtstrend",
    trendConsol: "Seitwärts / Konsolidierung",
    volume24h: "Volumen (24h)",
    volAboveAvg: "Überdurchschnittlich — hohe Aktivität",
    volBelowAvg: "Unterdurchschnittlich",
    fundSignals: "🔗 Fundamentale Signale",
    nextHalving: "Nächstes Halving",
    days: "Tage",
    halvingSub: "Apr 2028 — Belohnung um 50% gesenkt",
    s2fRatio: "Stock-to-Flow-Verhältnis",
    s2fSub: "S2F-Modellpreis: ~$288K USD",
    btcDom: "BTC-Dominanz",
    domHigh: "Hoch — Altcoins hinken hinterher",
    domLow: "Niedriger — Altseason möglich",
    mktCap: "Marktkapitalisierung",
    mktCapHigh: "Über 1,5 Bio. $ — institutionell",
    mktCapGrow: "Wachsend",
    keyLevels: "🎯 Wichtige Preisniveaus (14-Tage-Spanne)",
    resistance: "🔴 Widerstand",
    sellZone: "Verkaufsdruckzone",
    support: "🟢 Unterstützung",
    buyZone: "Kaufzone",
    high14d: "📈 14-Tage-Hoch",
    recentPeak: "Jüngster Höchststand",
    low14d: "📉 14-Tage-Tief",
    recentBottom: "Jüngster Tiefststand",
    current: "Aktuell",
    disclaimerTitle: "Nur zu Bildungs- und Analysezwecken.",
    disclaimerText: "Dieses Dashboard nutzt öffentlich zugängliche Daten zur Berechnung technischer Indikatoren. Es stellt KEINE Finanz- oder Anlageberatung dar. Krypto-Märkte sind volatil.",
  },
  fr: {
    title: "PANNEAU D'ANALYSE DU MARCHÉ BITCOIN",
    live: "EN DIRECT",
    updated: "Actualisé",
    refresh: "Actualiser",
    btcPrice: "Prix du Bitcoin",
    athDist: "du sommet historique",
    overallSignal: "Signal Global",
    signalBasis: "Basé sur l'analyse technique et fondamentale",
    signals: { strongBuy: "ACHAT FORT", buy: "ACHAT", neutral: "NEUTRE", sell: "VENTE", strongSell: "VENTE FORTE" },
    fgIndex: "Indice Peur & Avidité",
    marketSentiment: "Sentiment du marché",
    extremeFear: "Peur Extrême",
    extremeGreed: "Avidité Extrême",
    fgLabels: { extremeFear: "Peur Extrême", fear: "Peur", neutral: "Neutre", greed: "Avidité", extremeGreed: "Avidité Extrême" },
    rsiLabels: { oversold: "Survendu — Signal haussier", slightlyOversold: "Légèrement survendu", neutral: "Zone neutre", slightlyOverbought: "Légèrement suracheté", overbought: "Suracheté — Prudence" },
    techSignals: "📈 Signaux Techniques",
    rsi14: "RSI (14 jours)",
    mom24h: "Momentum 24h",
    momStrongBull: "Fort élan haussier",
    momStrongBear: "Fort élan baissier",
    momMod: "Momentum modéré",
    trend7d: "Tendance 7j",
    trendStrongUp: "Forte tendance haussière",
    trendStrongDown: "Forte tendance baissière",
    trendConsol: "Consolidation latérale",
    volume24h: "Volume (24h)",
    volAboveAvg: "Supérieur à la moyenne — forte activité",
    volBelowAvg: "Inférieur à la moyenne",
    fundSignals: "🔗 Signaux Fondamentaux",
    nextHalving: "Prochain Halving",
    days: "jours",
    halvingSub: "Avr 2028 — émission divisée par 2",
    s2fRatio: "Ratio Stock-to-Flow",
    s2fSub: "Prix modèle S2F : ~$288K USD",
    btcDom: "Dominance BTC",
    domHigh: "Élevée — altcoins en retrait",
    domLow: "Plus basse — saison altcoins possible",
    mktCap: "Capitalisation boursière",
    mktCapHigh: "Supérieure à 1,5 T$ — institutionnel",
    mktCapGrow: "En croissance",
    keyLevels: "🎯 Niveaux de Prix Clés (14 Jours)",
    resistance: "🔴 Résistance",
    sellZone: "Zone de pression vendeuse",
    support: "🟢 Support",
    buyZone: "Zone d'achat",
    high14d: "📈 Plus haut 14j",
    recentPeak: "Pic récent",
    low14d: "📉 Plus bas 14j",
    recentBottom: "Creux récent",
    current: "Actuel",
    disclaimerTitle: "Analyse éducative uniquement.",
    disclaimerText: "Ce tableau de bord utilise des données publiques pour calculer des indicateurs techniques. Ne constitue PAS un conseil financier ou d'investissement.",
  },
  pt: {
    title: "PAINEL DE ANÁLISE DO MERCADO BITCOIN",
    live: "AO VIVO",
    updated: "Atualizado",
    refresh: "Atualizar",
    btcPrice: "Preço do Bitcoin",
    athDist: "do topo histórico",
    overallSignal: "Sinal Geral",
    signalBasis: "Baseado em análise técnica e fundamentalista",
    signals: { strongBuy: "COMPRA FORTE", buy: "COMPRA", neutral: "NEUTRO", sell: "VENDA", strongSell: "VENDA FORTE" },
    fgIndex: "Índice de Medo e Ganância",
    marketSentiment: "Sentimento do mercado",
    extremeFear: "Medo Extremo",
    extremeGreed: "Ganância Extrema",
    fgLabels: { extremeFear: "Medo Extremo", fear: "Medo", neutral: "Neutro", greed: "Ganância", extremeGreed: "Ganância Extrema" },
    rsiLabels: { oversold: "Sobrevendido — Sinal de alta", slightlyOversold: "Levemente sobrevendido", neutral: "Zona neutra", slightlyOverbought: "Levemente sobrecomprado", overbought: "Sobrecomprado — Cautela" },
    techSignals: "📈 Sinais Técnicos",
    rsi14: "RSI (14 dias)",
    mom24h: "Momento 24h",
    momStrongBull: "Forte impulso de alta",
    momStrongBear: "Forte impulso de baixa",
    momMod: "Momento moderado",
    trend7d: "Tendência 7d",
    trendStrongUp: "Forte tendência de alta",
    trendStrongDown: "Forte tendência de baixa",
    trendConsol: "Lateralização / consolidação",
    volume24h: "Volume (24h)",
    volAboveAvg: "Acima da média — alta atividade",
    volBelowAvg: "Abaixo da média",
    fundSignals: "🔗 Sinais Fundamentais",
    nextHalving: "Próximo Halving",
    days: "dias",
    halvingSub: "Abr 2028 — emissão reduzida em 50%",
    s2fRatio: "Proporção Stock-to-Flow",
    s2fSub: "Preço modelo S2F: ~$288K USD",
    btcDom: "Dominância do BTC",
    domHigh: "Alta — altcoins atrasadas",
    domLow: "Mais baixa — possível temporada altcoin",
    mktCap: "Valor de Mercado",
    mktCapHigh: "Acima de $1,5T — nível institucional",
    mktCapGrow: "Em crescimento",
    keyLevels: "🎯 Níveis de Preço Chave (14 Dias)",
    resistance: "🔴 Resistência",
    sellZone: "Zona de pressão vendedora",
    support: "🟢 Suporte",
    buyZone: "Zona de compra",
    high14d: "📈 Máxima 14d",
    recentPeak: "Topo recente",
    low14d: "📉 Mínima 14d",
    recentBottom: "Fundo recente",
    current: "Atual",
    disclaimerTitle: "Apenas para fins educacionais.",
    disclaimerText: "Este painel utiliza dados públicos para calcular indicadores técnicos. NÃO constitui recomendação financeira ou de investimento.",
  },
  it: {
    title: "PANNELLO DI ANALISI DEL MERCATO BITCOIN",
    live: "DAL VIVO",
    updated: "Aggiornato",
    refresh: "Aggiorna",
    btcPrice: "Prezzo di Bitcoin",
    athDist: "dal massimo storico",
    overallSignal: "Segnale Globale",
    signalBasis: "Basato su analisi tecnica e fondamentale",
    signals: { strongBuy: "FORTE ACQUISTO", buy: "ACQUISTO", neutral: "NEUTRO", sell: "VENDITA", strongSell: "FORTE VENDITA" },
    fgIndex: "Indice di Paura e Avidità",
    marketSentiment: "Sentiment del mercato",
    extremeFear: "Paura Estrema",
    extremeGreed: "Avidità Estrema",
    fgLabels: { extremeFear: "Paura Estrema", fear: "Paura", neutral: "Neutro", greed: "Avidità", extremeGreed: "Avidità Estrema" },
    rsiLabels: { oversold: "Ipervenduto — Segnale rialzista", slightlyOversold: "Leggermente ipervenduto", neutral: "Zona neutrale", slightlyOverbought: "Leggermente ipercomprato", overbought: "Ipercomprato — Cautela" },
    techSignals: "📈 Segnali Tecnici",
    rsi14: "RSI (14 giorni)",
    mom24h: "Momentum 24h",
    momStrongBull: "Forte slancio rialzista",
    momStrongBear: "Forte slancio ribassista",
    momMod: "Momentum moderato",
    trend7d: "Trend 7g",
    trendStrongUp: "Forte trend rialzista",
    trendStrongDown: "Forte trend ribassista",
    trendConsol: "Laterale / consolidamento",
    volume24h: "Volume (24h)",
    volAboveAvg: "Sopra la media — alta attività",
    volBelowAvg: "Sotto la media",
    fundSignals: "🔗 Segnali Fondamentali",
    nextHalving: "Prossimo Halving",
    days: "giorni",
    halvingSub: "Apr 2028 — emissione ridotta del 50%",
    s2fRatio: "Rapporto Stock-to-Flow",
    s2fSub: "Prezzo modello S2F: ~$288K USD",
    btcDom: "Dominanza BTC",
    domHigh: "Alta — altcoin in ritardo",
    domLow: "Più bassa — possibile stagione altcoin",
    mktCap: "Capitalizzazione",
    mktCapHigh: "Sopra $1,5T — livello istituzionale",
    mktCapGrow: "In crescita",
    keyLevels: "🎯 Livelli Chiave di Prezzo (14 Giorni)",
    resistance: "🔴 Resistenza",
    sellZone: "Pressione di vendita",
    support: "🟢 Supporto",
    buyZone: "Zona di acquisto",
    high14d: "📈 Massimo 14g",
    recentPeak: "Picco recente",
    low14d: "📉 Minimo 14g",
    recentBottom: "Minimo recente",
    current: "Attuale",
    disclaimerTitle: "Solo a scopo educativo e analitico.",
    disclaimerText: "Questo pannello utilizza dati pubblici per elaborare indicatori quantitativi. NON costituisce consulenza finanziaria.",
  },
  nl: {
    title: "BITCOIN MARKTANALYSE DASHBOARD",
    live: "LIVE",
    updated: "Bijgewerkt",
    refresh: "Vernieuwen",
    btcPrice: "Bitcoin Koers",
    athDist: "van hoogste koers",
    overallSignal: "Algemeen Signaal",
    signalBasis: "Gebaseerd op technische + fundamentele analyse",
    signals: { strongBuy: "STERK KOPEN", buy: "KOPEN", neutral: "NEUTRAAL", sell: "VERKOPEN", strongSell: "STERK VERKOPEN" },
    fgIndex: "Fear & Greed Index",
    marketSentiment: "Marktsentiment",
    extremeFear: "Extreme Angst",
    extremeGreed: "Extreme Hebzucht",
    fgLabels: { extremeFear: "Extreme Angst", fear: "Angst", neutral: "Neutraal", greed: "Hebzucht", extremeGreed: "Extreme Hebzucht" },
    rsiLabels: { oversold: "Onderverkocht — Koopsignaal", slightlyOversold: "Licht onderverkocht", neutral: "Neutrale zone", slightlyOverbought: "Licht oververkocht", overbought: "Oververkocht — Wees voorzichtig" },
    techSignals: "📈 Technische Signalen",
    rsi14: "RSI (14 dagen)",
    mom24h: "24u Momentum",
    momStrongBull: "Sterk bullish momentum",
    momStrongBear: "Sterk bearish momentum",
    momMod: "Gematigd momentum",
    trend7d: "7d Trend",
    trendStrongUp: "Sterke stijgende trend",
    trendStrongDown: "Sterke dalende trend",
    trendConsol: "Zijwaarts / consolidatie",
    volume24h: "Volume (24u)",
    volAboveAvg: "Bovengemiddeld — hoge activiteit",
    volBelowAvg: "Beneden gemiddeld",
    fundSignals: "🔗 Fundamentele Signalen",
    nextHalving: "Volgende Halving",
    days: "dagen",
    halvingSub: "Apr 2028 — beloning 50% verlaagd",
    s2fRatio: "Stock-to-Flow Verhouding",
    s2fSub: "S2F modelprijs: ~$288K USD",
    btcDom: "BTC Dominantie",
    domHigh: "Hoog — altcoins blijven achter",
    domLow: "Lager — altseason mogelijk",
    mktCap: "Marktkapitalisatie",
    mktCapHigh: "Boven $1,5T — institutioneel",
    mktCapGrow: "Groeiend",
    keyLevels: "🎯 Belangrijke Prijsniveaus (14-Dagen Bereik)",
    resistance: "🔴 Weerstand",
    sellZone: "Verkoopdruk zone",
    support: "🟢 Ondersteuning",
    buyZone: "Koopzone",
    high14d: "📈 14d Hoogste",
    recentPeak: "Recente piek",
    low14d: "📉 14d Laagste",
    recentBottom: "Recent dieptepunt",
    current: "Huidig",
    disclaimerTitle: "Uitsluitend voor educatieve doeleinden.",
    disclaimerText: "Dit dashboard gebruikt openbare data om indicatoren te berekenen. Het is GEEN financieel advies.",
  },
  pl: {
    title: "PANEL ANALIZY RYNKU BITCOIN",
    live: "NA ŻYWO",
    updated: "Zaktualizowano",
    refresh: "Odśwież",
    btcPrice: "Cena Bitcoina",
    athDist: "od szczytu wszech czasów",
    overallSignal: "Ogólny Sygnał",
    signalBasis: "Na podstawie analizy technicznej i fundamentalnej",
    signals: { strongBuy: "SILNE KUPUJ", buy: "KUPUJ", neutral: "NEUTRALNIE", sell: "SPRZEDAJ", strongSell: "SILNE SPRZEDAJ" },
    fgIndex: "Indeks Strachu i Chciwości",
    marketSentiment: "Sentyment rynkowy",
    extremeFear: "Ekstremalny Strach",
    extremeGreed: "Ekstremalna Chciwość",
    fgLabels: { extremeFear: "Ekstremalny Strach", fear: "Strach", neutral: "Neutralnie", greed: "Chciwość", extremeGreed: "Ekstremalna Chciwość" },
    rsiLabels: { oversold: "Wyprzedany — Sygnał kupna", slightlyOversold: "Lekko wyprzedany", neutral: "Strefa neutralna", slightlyOverbought: "Lekko wykupiony", overbought: "Wykupiony — Zachowaj ostrożność" },
    techSignals: "📈 Sygnały Techniczne",
    rsi14: "RSI (14 dni)",
    mom24h: "Momentum 24h",
    momStrongBull: "Silny impuls wzrostowy",
    momStrongBear: "Silny impuls spadkowy",
    momMod: "Umiarkowane momentum",
    trend7d: "Trend 7d",
    trendStrongUp: "Silny trend wzrostowy",
    trendStrongDown: "Silny trend spadkowy",
    trendConsol: "Boczny / konsolidacja",
    volume24h: "Wolumen (24h)",
    volAboveAvg: "Powyżej średniej — wysoka aktywność",
    volBelowAvg: "Poniżej średniej",
    fundSignals: "🔗 Sygnały Fundamentalne",
    nextHalving: "Następny Halving",
    days: "dni",
    halvingSub: "Kwi 2028 — emisja obcięta o 50%",
    s2fRatio: "Wskaźnik Stock-to-Flow",
    s2fSub: "Cena modelu S2F: ~$288K USD",
    btcDom: "Dominacja BTC",
    domHigh: "Wysoka — altcoiny w tyle",
    domLow: "Niższa — możliwy sezon na altcoiny",
    mktCap: "Kapitalizacja rynkowa",
    mktCapHigh: "Powyżej 1,5 bln $ — poziom instytucjonalny",
    mktCapGrow: "Rosnąca",
    keyLevels: "🎯 Kluczowe Poziomy Cenowe (Zakres 14 Dni)",
    resistance: "🔴 Opór",
    sellZone: "Strefa presji sprzedających",
    support: "🟢 Wsparcie",
    buyZone: "Strefa kupujących",
    high14d: "📈 Szczyt 14d",
    recentPeak: "Ostatni szczyt",
    low14d: "📉 Dołek 14d",
    recentBottom: "Ostatni dołek",
    current: "Aktualna",
    disclaimerTitle: "Wyłącznie w celach edukacyjnych.",
    disclaimerText: "Ten panel wykorzystuje publiczne dane do obliczania wskaźników technicznych. NIE stanowi porady finansowej.",
  },
  tr: {
    title: "BITCOIN PİYASA ANALİZ PANELİ",
    live: "CANLI",
    updated: "Güncellendi",
    refresh: "Yenile",
    btcPrice: "Bitcoin Fiyatı",
    athDist: "tüm zamanların zirvesinden",
    overallSignal: "Genel Sinyal",
    signalBasis: "Teknik ve temel analiz verilerine dayalı",
    signals: { strongBuy: "GÜÇLÜ AL", buy: "AL", neutral: "NÖTR", sell: "SAT", strongSell: "GÜÇLÜ SAT" },
    fgIndex: "Korku ve Açgözlülük Endeksi",
    marketSentiment: "Piyasa duyarlılığı",
    extremeFear: "Aşırı Korku",
    extremeGreed: "Aşırı Açgözlülük",
    fgLabels: { extremeFear: "Aşırı Korku", fear: "Korku", neutral: "Nötr", greed: "Açgözlülük", extremeGreed: "Aşırı Açgözlülük" },
    rsiLabels: { oversold: "Aşırı Satım — Alım Sinyali", slightlyOversold: "Hafif aşırı satım", neutral: "Nötr bölge", slightlyOverbought: "Hafif aşırı alım", overbought: "Aşırı Alım — Dikkatli Olun" },
    techSignals: "📈 Teknik Sinyaller",
    rsi14: "RSI (14 günlük)",
    mom24h: "24s Momentum",
    momStrongBull: "Güçlü yükseliş ivmesi",
    momStrongBear: "Güçlü düşüş ivmesi",
    momMod: "Orta düzey ivme",
    trend7d: "7g Trend",
    trendStrongUp: "Güçlü yükseliş trendi",
    trendStrongDown: "Güçlü düşüş trendi",
    trendConsol: "Yatay / konsolidasyon",
    volume24h: "Hacim (24s)",
    volAboveAvg: "Ortalamanın üzerinde — yüksek aktivite",
    volBelowAvg: "Ortalamanın altında",
    fundSignals: "🔗 Temel Sinyaller",
    nextHalving: "Sonraki Yarılanma (Halving)",
    days: "gün",
    halvingSub: "Nis 2028 — ödül %50 azaltılacak",
    s2fRatio: "Stock-to-Flow Oranı",
    s2fSub: "S2F model fiyatı: ~$288K USD",
    btcDom: "BTC Hakimiyeti",
    domHigh: "Yüksek — altcoinler geride",
    domLow: "Düşük — altcoin sezonu olası",
    mktCap: "Piyasa Değeri",
    mktCapHigh: "1,5 Trilyon $ üzerinde — kurumsal düzey",
    mktCapGrow: "Büyüyor",
    keyLevels: "🎯 Temel Fiyat Seviyeleri (14 Günlük Aralık)",
    resistance: "🔴 Direnç",
    sellZone: "Satış baskısı bölgesi",
    support: "🟢 Destek",
    buyZone: "Alım bölgesi",
    high14d: "📈 14g En Yüksek",
    recentPeak: "Son zirve",
    low14d: "📉 14g En Düşük",
    recentBottom: "Son dip",
    current: "Mevcut",
    disclaimerTitle: "Yalnızca eğitim ve analiz amaçlıdır.",
    disclaimerText: "Bu panel teknik göstergeleri hesaplamak için halka açık verileri kullanır. Finansal veya yatırım tavsiyesi DEĞİLDİR.",
  },
  sv: {
    title: "BITCOIN MARKNADSANALYS INSTRUMENTPANEL",
    live: "LIVE",
    updated: "Uppdaterad",
    refresh: "Uppdatera",
    btcPrice: "Bitcoin-kurs",
    athDist: "från all-time high",
    overallSignal: "Övergripande signal",
    signalBasis: "Baserat på teknisk och fundamental analys",
    signals: { strongBuy: "STARK KÖP", buy: "KÖP", neutral: "NEUTRAL", sell: "SÄLJ", strongSell: "STARK SÄLJ" },
    fgIndex: "Fear & Greed Index",
    marketSentiment: "Marknadssentiment",
    extremeFear: "Extrem Rädsla",
    extremeGreed: "Extrem Girighet",
    fgLabels: { extremeFear: "Extrem Rädsla", fear: "Rädsla", neutral: "Neutral", greed: "Girighet", extremeGreed: "Extrem Girighet" },
    rsiLabels: { oversold: "Översåld — Köpsignal", slightlyOversold: "Något översåld", neutral: "Neutral zon", slightlyOverbought: "Något överköpt", overbought: "Överköpt — Iaktta försiktighet" },
    techSignals: "📈 Tekniska Signaler",
    rsi14: "RSI (14 dagar)",
    mom24h: "24h Momentum",
    momStrongBull: "Stark uppåtgående fart",
    momStrongBear: "Stark nedåtgående fart",
    momMod: "Måttligt momentum",
    trend7d: "7d Trend",
    trendStrongUp: "Stark uppåttrend",
    trendStrongDown: "Stark nedåttrend",
    trendConsol: "Sidledes / konsolidering",
    volume24h: "Volym (24h)",
    volAboveAvg: "Över genomsnittet — hög aktivitet",
    volBelowAvg: "Under genomsnittet",
    fundSignals: "🔗 Fundamentala Signaler",
    nextHalving: "Nästa Halvering",
    days: "dagar",
    halvingSub: "Apr 2028 — utbud minskar med 50%",
    s2fRatio: "Stock-to-Flow-kvot",
    s2fSub: "S2F-modellpris: ~$288K USD",
    btcDom: "BTC Dominans",
    domHigh: "Hög — altcoins eftersläpande",
    domLow: "Lägre — möjlig altcoin-säsong",
    mktCap: "Marknadsvärde",
    mktCapHigh: "Över 1,5 biljoner $ — institutionell nivå",
    mktCapGrow: "Växande",
    keyLevels: "🎯 Viktiga Prisnivåer (14 Dagars Intervall)",
    resistance: "🔴 Motstånd",
    sellZone: "Zon för säljtryck",
    support: "🟢 Stöd",
    buyZone: "Köpson",
    high14d: "📈 14d Högsta",
    recentPeak: "Senaste topp",
    low14d: "📉 14d Lägsta",
    recentBottom: "Senaste botten",
    current: "Nuvarande",
    disclaimerTitle: "Endast för utbildnings- och analysändamål.",
    disclaimerText: "Denna instrumentpanel använder offentliga data för att beräkna tekniska indikatorer. Utgör INTE finansiell rådgivning.",
  },
  ro: {
    title: "PANOU DE ANALIZĂ A PIEȚEI BITCOIN",
    live: "ÎN DIRECT",
    updated: "Actualizat",
    refresh: "Actualizează",
    btcPrice: "Preț Bitcoin",
    athDist: "față de maximul istoric",
    overallSignal: "Semnal General",
    signalBasis: "Bazat pe analiză tehnică și fundamentală",
    signals: { strongBuy: "CUMPĂRARE PUTERNICĂ", buy: "CUMPĂRĂ", neutral: "NEUTRU", sell: "VINDE", strongSell: "VÂNZARE PUTERNICĂ" },
    fgIndex: "Indice Frică & Lăcomie",
    marketSentiment: "Sentimentul pieței",
    extremeFear: "Frică Extremă",
    extremeGreed: "Lăcomie Extremă",
    fgLabels: { extremeFear: "Frică Extremă", fear: "Frică", neutral: "Neutru", greed: "Lăcomie", extremeGreed: "Lăcomie Extremă" },
    rsiLabels: { oversold: "Supravândut — Semnal de cumpărare", slightlyOversold: "Ușor supravândut", neutral: "Zonă neutră", slightlyOverbought: "Ușor supracumpărat", overbought: "Supracumpărat — Prudență" },
    techSignals: "📈 Semnale Tehnice",
    rsi14: "RSI (14 zile)",
    mom24h: "Momentum 24h",
    momStrongBull: "Impuls puternic de creștere",
    momStrongBear: "Impuls puternic de scădere",
    momMod: "Momentum moderat",
    trend7d: "Tendință 7z",
    trendStrongUp: "Tendință puternică ascendentă",
    trendStrongDown: "Tendință puternică descendentă",
    trendConsol: "Consolidare laterală",
    volume24h: "Volum (24h)",
    volAboveAvg: "Peste medie — activitate ridicată",
    volBelowAvg: "Sub medie",
    fundSignals: "🔗 Semnale Fundamentale",
    nextHalving: "Următorul Halving",
    days: "zile",
    halvingSub: "Apr 2028 — emisiune redusă cu 50%",
    s2fRatio: "Raport Stock-to-Flow",
    s2fSub: "Preț model S2F: ~$288K USD",
    btcDom: "Dominanță BTC",
    domHigh: "Ridicată — altcoins rămase în urmă",
    domLow: "Mai scăzută — posibil sezon altcoin",
    mktCap: "Capitalizare de Piață",
    mktCapHigh: "Peste 1,5T $ — nivel instituțional",
    mktCapGrow: "În creștere",
    keyLevels: "🎯 Niveluri Cheie de Preț (Interval 14 Zile)",
    resistance: "🔴 Rezistență",
    sellZone: "Zonă de presiune la vânzare",
    support: "🟢 Suport",
    buyZone: "Zonă de cumpărare",
    high14d: "📈 Maxim 14z",
    recentPeak: "Vârf recent",
    low14d: "📉 Minim 14z",
    recentBottom: "Punct minim recent",
    current: "Actual",
    disclaimerTitle: "Doar în scopuri educaționale și analitice.",
    disclaimerText: "Acest panou utilizează date publice pentru a calcula indicatori tehnici. NU constituie consultanță financiară sau de investiții.",
  },
  id: {
    title: "DASHBOARD ANALISIS PASAR BITCOIN",
    live: "LANGSUNG",
    updated: "Diperbarui",
    refresh: "Segarkan",
    btcPrice: "Harga Bitcoin",
    athDist: "dari rekor tertinggi",
    overallSignal: "Sinyal Pasar Keseluruhan",
    signalBasis: "Berdasarkan analisis teknikal dan fundamental",
    signals: { strongBuy: "BELI KUAT", buy: "BELI", neutral: "NETRAL", sell: "JUAL", strongSell: "JUAL KUAT" },
    fgIndex: "Indeks Fear & Greed",
    marketSentiment: "Sentimen pasar",
    extremeFear: "Ketakutan Ekstrem",
    extremeGreed: "Keserakahan Ekstrem",
    fgLabels: { extremeFear: "Ketakutan Ekstrem", fear: "Takut", neutral: "Netral", greed: "Serakah", extremeGreed: "Keserakahan Ekstrem" },
    rsiLabels: { oversold: "Jenuh Jual — Sinyal Beli", slightlyOversold: "Sedikit jenuh jual", neutral: "Zona netral", slightlyOverbought: "Sedikit jenuh beli", overbought: "Jenuh Beli — Waspada" },
    techSignals: "📈 Sinyal Teknikal",
    rsi14: "RSI (14 hari)",
    mom24h: "Momentum 24j",
    momStrongBull: "Momentum bullish kuat",
    momStrongBear: "Momentum bearish kuat",
    momMod: "Momentum moderat",
    trend7d: "Tren 7h",
    trendStrongUp: "Tren naik kuat",
    trendStrongDown: "Tren turun kuat",
    trendConsol: "Menyamping / konsolidasi",
    volume24h: "Volume (24j)",
    volAboveAvg: "Di atas rata-rata — aktivitas tinggi",
    volBelowAvg: "Di bawah rata-rata",
    fundSignals: "🔗 Sinyal Fundamental",
    nextHalving: "Halving Berikutnya",
    days: "hari",
    halvingSub: "Apr 2028 — pasokan dipotong 50%",
    s2fRatio: "Rasio Stock-to-Flow",
    s2fSub: "Harga model S2F: ~$288K USD",
    btcDom: "Dominasi BTC",
    domHigh: "Tinggi — altcoin tertinggal",
    domLow: "Rendah — musim altcoin mungkin terjadi",
    mktCap: "Kapitalisasi Pasar",
    mktCapHigh: "Di atas $1,5T — tingkat institusional",
    mktCapGrow: "Berkembang",
    keyLevels: "🎯 Level Harga Kunci (Rentang 14 Hari)",
    resistance: "🔴 Resistensi",
    sellZone: "Zona tekanan jual",
    support: "🟢 Dukungan (Support)",
    buyZone: "Zona beli",
    high14d: "📈 Tertinggi 14h",
    recentPeak: "Puncak terkini",
    low14d: "📉 Terendah 14h",
    recentBottom: "Dasar terkini",
    current: "Saat Ini",
    disclaimerTitle: "Hanya untuk tujuan edukasi dan analisis.",
    disclaimerText: "Dashboard ini memproses data publik untuk menghitung indikator teknikal. BUKAN merupakan nasihat keuangan atau investasi.",
  },
  ru: {
    title: "ПАНЕЛЬ АНАЛИЗА РЫНКА BITCOIN",
    live: "В ЭФИРЕ",
    updated: "Обновлено",
    refresh: "Обновить",
    btcPrice: "Цена Bitcoin",
    athDist: "от исторического максимума",
    overallSignal: "Общий рыночный сигнал",
    signalBasis: "На основе технического и фундаментального анализа",
    signals: { strongBuy: "АКТИВНО ПОКУПАТЬ", buy: "ПОКУПАТЬ", neutral: "НЕЙТРАЛЬНО", sell: "ПРОДАВАТЬ", strongSell: "АКТИВНО ПРОДАВАТЬ" },
    fgIndex: "Индекс страха и жадности",
    marketSentiment: "Настроения на рынке",
    extremeFear: "Чрезвычайный страх",
    extremeGreed: "Чрезвычайная жадность",
    fgLabels: { extremeFear: "Чрезвычайный страх", fear: "Страх", neutral: "Нейтрально", greed: "Жадность", extremeGreed: "Чрезвычайная жадность" },
    rsiLabels: { oversold: "Перепродан — Сигнал к покупке", slightlyOversold: "Умеренно перепродан", neutral: "Нейтральная зона", slightlyOverbought: "Умеренно перекуплен", overbought: "Перекуплен — Осторожно" },
    techSignals: "📈 Технические сигналы",
    rsi14: "RSI (14 дней)",
    mom24h: "Импульс 24ч",
    momStrongBull: "Сильный бычий импульс",
    momStrongBear: "Сильный медвежий импульс",
    momMod: "Умеренный импульс",
    trend7d: "Тренд 7д",
    trendStrongUp: "Сильный восходящий тренд",
    trendStrongDown: "Сильный нисходящий тренд",
    trendConsol: "Боковое движение / консолидация",
    volume24h: "Объем (24ч)",
    volAboveAvg: "Выше среднего — высокая активность",
    volBelowAvg: "Ниже среднего",
    fundSignals: "🔗 Фундаментальные сигналы",
    nextHalving: "Следующий халвинг",
    days: "дней",
    halvingSub: "Апр 2028 — эмиссия снизится на 50%",
    s2fRatio: "Коэффициент Stock-to-Flow",
    s2fSub: "Прогнозная цена S2F: ~$288K USD",
    btcDom: "Доминирование BTC",
    domHigh: "Высокое — альткоины отстают",
    domLow: "Снижается — возможен сезон альткоинов",
    mktCap: "Рыночная капитализация",
    mktCapHigh: "Свыше $1.5T — институциональный уровень",
    mktCapGrow: "Растет",
    keyLevels: "🎯 Ключевые ценовые уровни (14-дневный диапазон)",
    resistance: "🔴 Сопротивление",
    sellZone: "Зона давления продавцов",
    support: "🟢 Поддержка",
    buyZone: "Зона покупок",
    high14d: "📈 Максимум 14д",
    recentPeak: "Недавний пик",
    low14d: "📉 Минимум 14д",
    recentBottom: "Недавнее дно",
    current: "Текущая",
    disclaimerTitle: "Исключительно в образовательных целях.",
    disclaimerText: "Эта панель использует открытые рыночные данные для расчетов. НЕ является финансовой или инвестиционной рекомендацией.",
  },
  uk: {
    title: "ПАНЕЛЬ АНАЛІЗУ РИНКУ BITCOIN",
    live: "НАЖИВО",
    updated: "Оновлено",
    refresh: "Оновити",
    btcPrice: "Ціна Bitcoin",
    athDist: "від історичного максимуму",
    overallSignal: "Загальний ринковий сигнал",
    signalBasis: "На основі технічного та фундаментального аналізу",
    signals: { strongBuy: "АКТИВНО КУПУВАТИ", buy: "КУПУВАТИ", neutral: "НЕЙТРАЛЬНО", sell: "ПРОДАВАТИ", strongSell: "АКТИВНО ПРОДАВАТИ" },
    fgIndex: "Індекс страху та жадібності",
    marketSentiment: "Настрої ринку",
    extremeFear: "Екстремальний страх",
    extremeGreed: "Екстремальна жадібність",
    fgLabels: { extremeFear: "Екстремальний страх", fear: "Страх", neutral: "Нейтрально", greed: "Жадібність", extremeGreed: "Екстремальна жадібність" },
    rsiLabels: { oversold: "Перепроданий — Сигнал на купівлю", slightlyOversold: "Помірно перепроданий", neutral: "Нейтральна зона", slightlyOverbought: "Помірно перекуплений", overbought: "Перекуплений — Обережно" },
    techSignals: "📈 Технічні сигнали",
    rsi14: "RSI (14 днів)",
    mom24h: "Імпульс 24г",
    momStrongBull: "Сильний бичачий імпульс",
    momStrongBear: "Сильний ведмежий імпульс",
    momMod: "Помірний імпульс",
    trend7d: "Тренд 7д",
    trendStrongUp: "Сильний висхідний тренд",
    trendStrongDown: "Сильний низхідний тренд",
    trendConsol: "Боковик / консолідація",
    volume24h: "Обсяг (24г)",
    volAboveAvg: "Вище середнього — висока активність",
    volBelowAvg: "Нижче середнього",
    fundSignals: "🔗 Фундаментальні сигнали",
    nextHalving: "Наступний халвінг",
    days: "днів",
    halvingSub: "Кві 2028 — емісія скоротиться на 50%",
    s2fRatio: "Коефіцієнт Stock-to-Flow",
    s2fSub: "Прогнозна ціна S2F: ~$288K USD",
    btcDom: "Домінування BTC",
    domHigh: "Високе — альткоїни відстають",
    domLow: "Знижується — можливий сезон альткоїнів",
    mktCap: "Ринкова капіталізація",
    mktCapHigh: "Понад $1.5T — інституційний рівень",
    mktCapGrow: "Зростає",
    keyLevels: "🎯 Ключові цінові рівні (14-денний діапазон)",
    resistance: "🔴 Опір",
    sellZone: "Зона тиску продавців",
    support: "🟢 Підтримка",
    buyZone: "Зона купівлі",
    high14d: "📈 Максимум 14д",
    recentPeak: "Нещодавній пік",
    low14d: "📉 Мінімум 14д",
    recentBottom: "Нещодавнє дно",
    current: "Поточна",
    disclaimerTitle: "Виключно в освітніх цілях.",
    disclaimerText: "Ця панель використовує загальнодоступні ринкові дані для розрахунку технічних показників. НЕ є фінансовою порадою.",
  },
  vi: {
    title: "BẢNG ĐIỀU KHIỂN PHÂN TÍCH THỊ TRƯỜNG BITCOIN",
    live: "TRỰC TIẾP",
    updated: "Đã cập nhật",
    refresh: "Làm mới",
    btcPrice: "Giá Bitcoin",
    athDist: "so với đỉnh lịch sử",
    overallSignal: "Tín hiệu thị trường tổng thể",
    signalBasis: "Dựa trên phân tích kỹ thuật và các yếu tố cơ bản",
    signals: { strongBuy: "MUA MẠNH", buy: "MUA", neutral: "TRUNG LẬP", sell: "BÁN", strongSell: "BÁN MẠNH" },
    fgIndex: "Chỉ số Sợ hãi & Tham lam",
    marketSentiment: "Tâm lý thị trường",
    extremeFear: "Cực kỳ sợ hãi",
    extremeGreed: "Cực kỳ tham lam",
    fgLabels: { extremeFear: "Cực kỳ sợ hãi", fear: "Sợ hãi", neutral: "Trung lập", greed: "Tham lam", extremeGreed: "Cực kỳ tham lam" },
    rsiLabels: { oversold: "Quá bán — Tín hiệu mua", slightlyOversold: "Hơi quá bán", neutral: "Vùng trung lập", slightlyOverbought: "Hơi quá mua", overbought: "Quá mua — Thận trọng" },
    techSignals: "📈 Tín hiệu kỹ thuật",
    rsi14: "RSI (14 ngày)",
    mom24h: "Động lượng 24h",
    momStrongBull: "Đà tăng giá mạnh mẽ",
    momStrongBear: "Đà giảm giá mạnh mẽ",
    momMod: "Động lượng vừa phải",
    trend7d: "Xu hướng 7 ngày",
    trendStrongUp: "Xu hướng tăng mạnh",
    trendStrongDown: "Xu hướng giảm mạnh",
    trendConsol: "Đi ngang / tích lũy",
    volume24h: "Khối lượng (24h)",
    volAboveAvg: "Cao hơn trung bình — hoạt động sôi động",
    volBelowAvg: "Thấp hơn mức trung bình",
    fundSignals: "🔗 Tín hiệu cơ bản",
    nextHalving: "Halving tiếp theo",
    days: "ngày",
    halvingSub: "Tháng 4/2028 — phần thưởng giảm 50%",
    s2fRatio: "Tỷ lệ Stock-to-Flow",
    s2fSub: "Giá mục tiêu S2F: ~$288K USD",
    btcDom: "Tỷ trọng thống trị BTC",
    domHigh: "Cao — altcoin tụt lại phía sau",
    domLow: "Thấp hơn — có thể là mùa altcoin",
    mktCap: "Vốn hóa thị trường",
    mktCapHigh: "Trên 1,5 nghìn tỷ USD — cấp độ tổ chức",
    mktCapGrow: "Đang tăng trưởng",
    keyLevels: "🎯 Các mức giá then chốt (Khoảng 14 ngày)",
    resistance: "🔴 Kháng cự",
    sellZone: "Khu vực áp lực bán",
    support: "🟢 Hỗ trợ",
    buyZone: "Khu vực mua tích lũy",
    high14d: "📈 Đỉnh 14 ngày",
    recentPeak: "Mức đỉnh gần nhất",
    low14d: "📉 Đáy 14 ngày",
    recentBottom: "Mức đáy gần nhất",
    current: "Hiện tại",
    disclaimerTitle: "Chỉ nhằm mục đích giáo dục và nghiên cứu.",
    disclaimerText: "Bảng phân tích này tổng hợp dữ liệu công khai để tính toán các chỉ báo kỹ thuật. KHÔNG cấu thành lời khuyên tài chính hoặc đầu tư.",
  },
  ja: {
    title: "BITCOIN 市場分析ダッシュボード",
    live: "ライブ",
    updated: "更新日時",
    refresh: "更新",
    btcPrice: "ビットコイン価格",
    athDist: "最高値（ATH）からの乖離",
    overallSignal: "総合市場シグナル",
    signalBasis: "テクニカルおよびファンダメンタルズ分析に基づく",
    signals: { strongBuy: "強力買い", buy: "買い", neutral: "中立", sell: "売り", strongSell: "強力売り" },
    fgIndex: "恐怖＆強欲指数",
    marketSentiment: "市場心理",
    extremeFear: "極度の恐怖",
    extremeGreed: "極度の強欲",
    fgLabels: { extremeFear: "極度の恐怖", fear: "恐怖", neutral: "中立", greed: "強欲", extremeGreed: "極度の強欲" },
    rsiLabels: { oversold: "売られすぎ — 買いシグナル", slightlyOversold: "やや売られすぎ", neutral: "中立圏", slightlyOverbought: "やや買われすぎ", overbought: "買われすぎ — 要警戒" },
    techSignals: "📈 テクニカルシグナル",
    rsi14: "RSI（14日間）",
    mom24h: "24時間モメンタム",
    momStrongBull: "強い上昇モメンタム",
    momStrongBear: "強い下落モメンタム",
    momMod: "中立的なモメンタム",
    trend7d: "7日間トレンド",
    trendStrongUp: "強い上昇トレンド",
    trendStrongDown: "強い下降トレンド",
    trendConsol: "もみ合い / 保ち合い",
    volume24h: "取引高（24時間）",
    volAboveAvg: "平均以上 — 活発な市場取引",
    volBelowAvg: "平均未満",
    fundSignals: "🔗 ファンダメンタルシグナル",
    nextHalving: "次回半減期",
    days: "日後",
    halvingSub: "2028年4月 — 新規供給量が50%減少",
    s2fRatio: "ストック・トゥ・フロー比率",
    s2fSub: "S2Fモデル予測価格: 約28.8万ドル",
    btcDom: "BTCドミナンス",
    domHigh: "高水準 — アルトコイン出遅れ",
    domLow: "低下傾向 — アルトシーズンの可能性",
    mktCap: "時価総額",
    mktCapHigh: "1.5兆ドル超 — 機関投資家水準",
    mktCapGrow: "成長中",
    keyLevels: "🎯 重要価格帯（14日間レンジ）",
    resistance: "🔴 レジスタンス（抵抗帯）",
    sellZone: "売り圧力ゾーン",
    support: "🟢 サポート（支持帯）",
    buyZone: "買いゾーン",
    high14d: "📈 14日間高値",
    recentPeak: "直近のピーク",
    low14d: "📉 14日間安値",
    recentBottom: "直近の底値",
    current: "現在値",
    disclaimerTitle: "教育および分析目的のみを意図しています。",
    disclaimerText: "当ダッシュボードは公開データをもとに各種テクニカル指標を自動計算しています。金融や投資のアドバイスではありません。",
  },
  ko: {
    title: "비트코인 시장 종합 분석 대시보드",
    live: "실시간",
    updated: "업데이트",
    refresh: "새로고침",
    btcPrice: "비트코인 시세",
    athDist: "역대 최고가 대비",
    overallSignal: "종합 시장 분석 시그널",
    signalBasis: "기술적 분석 및 펀더멘털 데이터 종합 산출",
    signals: { strongBuy: "강력 매수", buy: "매수", neutral: "중립", sell: "매도", strongSell: "강력 매도" },
    fgIndex: "공포 & 탐욕 지수",
    marketSentiment: "시장 투자심리",
    extremeFear: "극단적 공포",
    extremeGreed: "극단적 탐욕",
    fgLabels: { extremeFear: "극단적 공포", fear: "공포", neutral: "중립", greed: "탐욕", extremeGreed: "극단적 탐욕" },
    rsiLabels: { oversold: "과매도 — 매수 기회", slightlyOversold: "다소 과매도", neutral: "중립 구간", slightlyOverbought: "다소 과매수", overbought: "과매수 — 주의 구간" },
    techSignals: "📈 기술적 지표",
    rsi14: "RSI (14일)",
    mom24h: "24시간 모멘텀",
    momStrongBull: "강한 상승 모멘텀",
    momStrongBear: "강한 하락 모멘텀",
    momMod: "완만한 모멘텀",
    trend7d: "7일 추세",
    trendStrongUp: "강한 상승 추세",
    trendStrongDown: "강한 하락 추세",
    trendConsol: "횡보 / 박스권",
    volume24h: "거래대금 (24시간)",
    volAboveAvg: "평균 상회 — 시장 거래 활발",
    volBelowAvg: "평균 하회",
    fundSignals: "🔗 펀더멘털 시그널",
    nextHalving: "다음 반감기",
    days: "일",
    halvingSub: "2028년 4월 — 블록 보상 50% 감축",
    s2fRatio: "Stock-to-Flow 모델 비율",
    s2fSub: "S2F 모델 추정가: 약 $288K USD",
    btcDom: "비트코인 도미넌스",
    domHigh: "높음 — 알트코인 상대적 약세",
    domLow: "낮아짐 — 알트코인 장세 가능성",
    mktCap: "총 시가총액",
    mktCapHigh: "1.5조 달러 초과 — 기관 자금 유입",
    mktCapGrow: "상승세",
    keyLevels: "🎯 핵심 지지 및 저항선 (14일 기준)",
    resistance: "🔴 저항선",
    sellZone: "매도 압력 구간",
    support: "🟢 지지선",
    buyZone: "매수 지지 구간",
    high14d: "📈 14일 최고가",
    recentPeak: "단기 최고점",
    low14d: "📉 14일 최저가",
    recentBottom: "단기 최저점",
    current: "현재가",
    disclaimerTitle: "교육 및 시장 분석 목적에 한합니다.",
    disclaimerText: "본 대시보드는 공개된 온체인 및 시세 데이터를 기반으로 수학적 지표를 산출합니다. 투자 자문이나 금융 추천이 아닙니다.",
  },
  zh: {
    title: "比特币市场综合量化分析看板",
    live: "实时",
    updated: "更新时间",
    refresh: "刷新",
    btcPrice: "比特币实时价格",
    athDist: "距历史最高点",
    overallSignal: "综合市场量化信号",
    signalBasis: "基于技术指标与链上基本面综合测算",
    signals: { strongBuy: "强力买入", buy: "买入", neutral: "中立", sell: "卖出", strongSell: "强力卖出" },
    fgIndex: "恐慌与贪婪指数",
    marketSentiment: "市场情绪",
    extremeFear: "极度恐慌",
    extremeGreed: "极度贪婪",
    fgLabels: { extremeFear: "极度恐慌", fear: "恐慌", neutral: "中立", greed: "贪婪", extremeGreed: "极度贪婪" },
    rsiLabels: { oversold: "超卖 — 买入信号", slightlyOversold: "略微超卖", neutral: "中立区间", slightlyOverbought: "略微超买", overbought: "超买 — 注意回调" },
    techSignals: "📈 技术分析信号",
    rsi14: "RSI (14日)",
    mom24h: "24小时动量",
    momStrongBull: "强劲多头动能",
    momStrongBear: "强劲空头动能",
    momMod: "温和动能",
    trend7d: "7日走势",
    trendStrongUp: "强劲上升趋势",
    trendStrongDown: "强劲下降趋势",
    trendConsol: "横盘震荡 / 整理",
    volume24h: "24小时交易量",
    volAboveAvg: "高于平均水平 — 交易活跃",
    volBelowAvg: "低于平均水平",
    fundSignals: "🔗 基本面信号",
    nextHalving: "下次减半倒计时",
    days: "天",
    halvingSub: "2028年4月 — 出块奖励削减50%",
    s2fRatio: "S2F存量流向比率",
    s2fSub: "S2F模型预测目标价: ~$288K USD",
    btcDom: "比特币市值占比",
    domHigh: "高位 — 山寨币表现相对滞后",
    domLow: "走低 — 可能迎来山寨币行情",
    mktCap: "总市值",
    mktCapHigh: "超1.5万亿美元 — 机构投资级别",
    mktCapGrow: "稳步增长",
    keyLevels: "🎯 关键价格点位 (14日区间)",
    resistance: "🔴 阻力位",
    sellZone: "抛压阻力区间",
    support: "🟢 支撑位",
    buyZone: "买盘承接区间",
    high14d: "📈 14日高点",
    recentPeak: "近期阶段顶",
    low14d: "📉 14日低点",
    recentBottom: "近期阶段底",
    current: "当前价",
    disclaimerTitle: "仅供信息参考与教育分析。",
    disclaimerText: "本面板采用公开发布的市场数据计算量化指标，不构成任何形式的金融咨询或投资建议。加密市场波动极大，请严格做好风险控制。",
  },
  ar: {
    title: "لوحة التحليل الفني والكمي لسوق البيتكوين",
    live: "مباشر",
    updated: "آخر تحديث",
    refresh: "تحديث البيانات",
    btcPrice: "سعر البيتكوين",
    athDist: "عن أعلى قمة تاريخية",
    overallSignal: "إشارات التحليل الفني والكمي للسوق",
    signalBasis: "مبني على التحليل الفني المتقدم ومؤشرات الشبكة الأساسية",
    signals: { strongBuy: "شراء قوي", buy: "شراء", neutral: "محايد", sell: "بيع", strongSell: "بيع قوي" },
    fgIndex: "مؤشر الخوف والطمع",
    marketSentiment: "معنويات السوق",
    extremeFear: "خوف شديد",
    extremeGreed: "طمع شديد",
    fgLabels: { extremeFear: "خوف شديد", fear: "خوف", neutral: "محايد", greed: "طمع", extremeGreed: "طمع شديد" },
    rsiLabels: { oversold: "ذروة البيع — إشارة شراء صاعدة", slightlyOversold: "تشبع بيعي نسبي", neutral: "منطقة محايدة", slightlyOverbought: "تشبع شرائي نسبي", overbought: "ذروة الشراء — يرجى الحذر" },
    techSignals: "📈 المؤشرات الفنية",
    rsi14: "مؤشر القوة النسبية RSI (14 يوماً)",
    mom24h: "الزخم (24 ساعة)",
    momStrongBull: "زخم صعودي قوي",
    momStrongBear: "زخم هبوطي قوي",
    momMod: "زخم معتدل",
    trend7d: "الاتجاه (7 أيام)",
    trendStrongUp: "اتجاه صاعد قوي",
    trendStrongDown: "اتجاه هابط قوي",
    trendConsol: "حركة عرضية / تذبذب",
    volume24h: "حجم التداول (24 ساعة)",
    volAboveAvg: "أعلى من المتوسط — سيولة ونشاط مرتفع",
    volBelowAvg: "أقل من المتوسط",
    fundSignals: "🔗 المؤشرات الأساسية",
    nextHalving: "تنصيف البيتكوين القادم",
    days: "يوماً",
    halvingSub: "أبريل 2028 — خفض مكافأة التعدين بنسبة 50%",
    s2fRatio: "معدل المخزون إلى التدفق S2F",
    s2fSub: "سعر النموذج المستهدف: ~288 ألف دولار",
    btcDom: "نسبة هيمنة البيتكوين",
    domHigh: "مرتفعة — تفوق على العملات البديلة",
    domLow: "منخفضة — احتمالية موسم العملات البديلة",
    mktCap: "القيمة السوقية الإجمالية",
    mktCapHigh: "أكثر من 1.5 تريليون دولار — مستوى مؤسسي",
    mktCapGrow: "في نمو مستمر",
    keyLevels: "🎯 المستويات السعرية المحورية (نطاق 14 يوماً)",
    resistance: "🔴 مستوى المقاومة",
    sellZone: "منطقة ضغط بيعي",
    support: "🟢 مستوى الدعم",
    buyZone: "منطقة طلب شرائي",
    high14d: "📈 أعلى سعر (14 يوماً)",
    recentPeak: "القمة الأخيرة",
    low14d: "📉 أدنى سعر (14 يوماً)",
    recentBottom: "القاع الأخير",
    current: "السعر الحالي",
    disclaimerTitle: "لأغراض تعليمية وتحليلية فقط.",
    disclaimerText: "تستخدم هذه اللوحة بيانات السوق العامة لحساب المؤشرات الكمية. لا تشكل أي نصيحة مالية أو استثمارية على الإطلاق.",
  },
};

// ── Overall signal score ─────────────────────────────────────────────────────
function getOverallSignal(rsi: number, fg: number, ch24: number, ch7: number, t: DashboardTexts) {
  let score = 0;
  // RSI
  if (rsi < 30) score += 2;
  else if (rsi < 45) score += 1;
  else if (rsi > 75) score -= 2;
  else if (rsi > 60) score -= 1;
  // Fear & Greed
  if (fg <= 20) score += 2;
  else if (fg <= 40) score += 1;
  else if (fg >= 80) score -= 2;
  else if (fg >= 65) score -= 1;
  // 24h
  if (ch24 > 4) score += 1;
  else if (ch24 < -4) score -= 1;
  // 7d
  if (ch7 > 12) score += 1;
  else if (ch7 < -12) score -= 1;

  if (score >= 4)  return { label: t.signals.strongBuy,  color: "#39d353", bg: "rgba(57,211,83,0.12)",   icon: "🚀", bars: 5 };
  if (score >= 2)  return { label: t.signals.buy,        color: "#3fb950", bg: "rgba(63,185,80,0.10)",  icon: "📈", bars: 4 };
  if (score === 0) return { label: t.signals.neutral,    color: "#f7931a", bg: "rgba(247,147,26,0.10)", icon: "⚖️", bars: 3 };
  if (score >= -2) return { label: t.signals.sell,       color: "#f85149", bg: "rgba(248,81,73,0.10)",  icon: "📉", bars: 2 };
  return               { label: t.signals.strongSell,   color: "#c93c37", bg: "rgba(201,60,55,0.12)",  icon: "🔻", bars: 1 };
}

function rsiLabel(rsi: number, t: DashboardTexts): { text: string; color: string } {
  if (rsi < 30) return { text: t.rsiLabels.oversold, color: "#3fb950" };
  if (rsi < 45) return { text: t.rsiLabels.slightlyOversold, color: "#8bc34a" };
  if (rsi < 55) return { text: t.rsiLabels.neutral, color: "#f7931a" };
  if (rsi < 70) return { text: t.rsiLabels.slightlyOverbought, color: "#ff9800" };
  return { text: t.rsiLabels.overbought, color: "#f85149" };
}

function fgLabel(fg: number, t: DashboardTexts): { text: string; color: string } {
  if (fg <= 20) return { text: t.fgLabels.extremeFear, color: "#3fb950" };
  if (fg <= 40) return { text: t.fgLabels.fear, color: "#8bc34a" };
  if (fg <= 60) return { text: t.fgLabels.neutral, color: "#f7931a" };
  if (fg <= 80) return { text: t.fgLabels.greed, color: "#ff9800" };
  return { text: t.fgLabels.extremeGreed, color: "#f85149" };
}

// ── Approximate support/resistance from 14d OHLC ────────────────────────────
function calcLevels(ohlc: number[][], currentPrice: number) {
  if (!ohlc.length) return { support: currentPrice * 0.94, resistance: currentPrice * 1.06 };
  const lows  = ohlc.map(c => c[3]);
  const highs = ohlc.map(c => c[2]);
  const minLow  = Math.min(...lows);
  const maxHigh = Math.max(...highs);
  // Support = 61.8% Fib between recent low and current
  const support    = minLow + (currentPrice - minLow) * 0.382;
  // Resistance = 61.8% above current toward recent high
  const resistance = currentPrice + (maxHigh - currentPrice) * 0.618;
  return {
    support:    Math.round(support / 100) * 100,
    resistance: Math.round(resistance / 100) * 100,
    rangeHigh:  maxHigh,
    rangeLow:   minLow,
  };
}

// ── Next halving countdown ───────────────────────────────────────────────────
function halvingCountdown() {
  const halvingDate = new Date("2028-04-17T00:00:00Z");
  const now = new Date();
  const diff = halvingDate.getTime() - now.getTime();
  const days = Math.max(0, Math.floor(diff / 86400000));
  return days;
}

const S2F_RATIO = 120.9;

interface BTCAnalysisDashboardProps {
  lang?: string;
}

export default function BTCAnalysisDashboard({ lang }: BTCAnalysisDashboardProps) {
  const pathname = usePathname();
  
  // Detect current language
  let activeLang = lang;
  if (!activeLang && pathname) {
    const segment = pathname.split("/")[1];
    if (segment && segment in DASHBOARD_I18N) {
      activeLang = segment;
    }
  }
  const currentLang = activeLang && activeLang in DASHBOARD_I18N ? activeLang : "en";
  const t = DASHBOARD_I18N[currentLang] || DASHBOARD_I18N.en;
  const isRtl = currentLang === "ar";

  const [price, setPrice] = useState(0);
  const [change24, setChange24] = useState(0);
  const [change7, setChange7] = useState(0);
  const [marketCap, setMarketCap] = useState(0);
  const [volume, setVolume] = useState(0);
  const [ath, setAth] = useState(109026);
  const [fg, setFg] = useState(50);
  const [closes, setCloses] = useState<number[]>([]);
  const [ohlc, setOhlc] = useState<number[][]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState("");
  const [dominance, setDominance] = useState(55);

  const fetchData = useCallback(async () => {
    try {
      // 1. Basic price data
      const priceRes = await fetch(
        "https://api.coingecko.com/api/v3/coins/bitcoin?localization=false&tickers=false&community_data=false&developer_data=false"
      );
      if (priceRes.ok) {
        const d = await priceRes.json();
        setPrice(d.market_data.current_price.usd);
        setChange24(d.market_data.price_change_percentage_24h);
        setChange7(d.market_data.price_change_percentage_7d);
        setMarketCap(d.market_data.market_cap.usd);
        setVolume(d.market_data.total_volume.usd);
        setAth(d.market_data.ath.usd);
      }

      // 2. OHLC for RSI (14 days)
      const ohlcRes = await fetch(
        "https://api.coingecko.com/api/v3/coins/bitcoin/ohlc?vs_currency=usd&days=14"
      );
      if (ohlcRes.ok) {
        const data: number[][] = await ohlcRes.json();
        setOhlc(data);
        const closePrices = data.map((c) => c[4]);
        setCloses(closePrices);
      }

      // 3. Fear & Greed Index
      const fgRes = await fetch("https://api.alternative.me/fng/?limit=1");
      if (fgRes.ok) {
        const d = await fgRes.json();
        const val = parseInt(d.data[0].value, 10);
        setFg(val);
      }

      // 4. Global data for BTC Dominance
      const globRes = await fetch("https://api.coingecko.com/api/v3/global");
      if (globRes.ok) {
        const gd = await globRes.json();
        if (gd.data?.market_cap_percentage?.btc) {
          setDominance(gd.data.market_cap_percentage.btc);
        }
      }

      setLastUpdated(new Date().toLocaleTimeString());
    } catch {
      // Graceful fallback with realistic benchmark values if API fails
      setPrice(prev => prev || 94500);
      setChange24(prev => prev || 2.4);
      setChange7(prev => prev || 5.1);
      setMarketCap(prev => prev || 1.86e12);
      setVolume(prev => prev || 34.2e9);
      setCloses([91000, 91500, 92000, 91800, 92500, 93000, 92800, 93500, 94000, 93800, 94200, 94000, 94400, 94500]);
      setLastUpdated(new Date().toLocaleTimeString());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5 * 60 * 1000); // refresh every 5 min
    return () => clearInterval(interval);
  }, [fetchData]);

  const rsi = calcRSI(closes);
  const levels = calcLevels(ohlc, price || 94500);
  const signal = getOverallSignal(rsi, fg, change24, change7, t);
  const halvingDays = halvingCountdown();
  const athDistPct = price > 0 ? ((price - ath) / ath) * 100 : -13;

  const fmtPrice = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });
  const fmtB = (n: number) => \`$\${(n / 1e9).toFixed(1)}B\`;
  const fmtPct = (n: number) => \`\${n >= 0 ? "+" : ""}\${n.toFixed(2)}%\`;

  const rsi14 = rsiLabel(rsi, t);
  const fgInfo = fgLabel(fg, t);

  if (loading) {
    return (
      <div className="rounded-2xl p-6 animate-pulse" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <div className="h-6 rounded mb-4 w-48" style={{ background: "var(--card-border)" }} />
        <div className="grid grid-cols-3 gap-4">
          {[1,2,3].map(i => <div key={i} className="h-20 rounded" style={{ background: "var(--card-border)" }} />)}
        </div>
      </div>
    );
  }

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="rounded-2xl overflow-hidden" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b flex-wrap gap-2" style={{ borderColor: "var(--card-border)", background: "var(--background)" }}>
        <div className="flex items-center gap-2">
          <span className="text-lg">📊</span>
          <span className="font-bold tracking-wide text-sm" style={{ color: "var(--foreground)" }}>
            {t.title}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full font-bold" style={{ background: "rgba(63,185,80,0.15)", color: "var(--success)" }}>
            ● {t.live}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: "var(--muted)" }}>
            {t.updated} {lastUpdated || "—"}
          </span>
          <button onClick={fetchData} className="text-xs px-2 py-0.5 rounded cursor-pointer transition-colors hover:opacity-80" style={{ color: "var(--accent)", border: "1px solid rgba(247,147,26,0.3)" }}>
            ↻ {t.refresh}
          </button>
        </div>
      </div>

      {/* Top row — Price + Signal + F&G */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-b" style={{ borderColor: "var(--card-border)" }}>
        {/* Price */}
        <div className="p-5 border-r border-b md:border-b-0" style={{ borderColor: "var(--card-border)" }}>
          <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "var(--muted)" }}>
            {t.btcPrice}
          </div>
          <div className="text-3xl font-bold font-mono" style={{ color: "var(--foreground)" }}>\${fmtPrice(price)}</div>
          <div className="flex gap-3 mt-2">
            <span className="text-sm font-semibold" style={{ color: change24 >= 0 ? "var(--success)" : "var(--danger)" }}>{fmtPct(change24)} 24h</span>
            <span className="text-sm font-semibold" style={{ color: change7 >= 0 ? "var(--success)" : "var(--danger)" }}>{fmtPct(change7)} 7d</span>
          </div>
          <div className="text-xs mt-2" style={{ color: "var(--muted)" }}>
            ATH: \${fmtPrice(ath)} <span style={{ color: athDistPct >= 0 ? "var(--success)" : "var(--danger)" }}>({fmtPct(athDistPct)})</span>
          </div>
        </div>

        {/* Overall Signal */}
        <div className="p-5 text-center border-r border-b md:border-b-0" style={{ borderColor: "var(--card-border)", background: signal.bg }}>
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>
            {t.overallSignal}
          </div>
          <div className="text-2xl mb-1">{signal.icon}</div>
          <div className="text-2xl font-bold tracking-widest" style={{ color: signal.color }}>{signal.label}</div>
          <div className="flex justify-center gap-1 mt-3">
            {[1,2,3,4,5].map(b => (
              <div key={b} className="h-2 w-6 rounded-full" style={{ background: b <= signal.bars ? signal.color : "var(--card-border)" }} />
            ))}
          </div>
          <div className="text-xs mt-2" style={{ color: "var(--muted)" }}>
            {t.signalBasis}
          </div>
        </div>

        {/* Fear & Greed */}
        <div className="p-5">
          <div className="text-xs uppercase tracking-widest mb-2" style={{ color: "var(--muted)" }}>
            {t.fgIndex}
          </div>
          <div className="flex items-end gap-3">
            <div className="text-4xl font-bold font-mono" style={{ color: fgInfo.color }}>{fg}</div>
            <div>
              <div className="text-sm font-bold" style={{ color: fgInfo.color }}>{fgInfo.text}</div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>
                {t.marketSentiment}
              </div>
            </div>
          </div>
          {/* Gauge bar */}
          <div className="mt-3 h-3 rounded-full overflow-hidden" style={{ background: "linear-gradient(90deg, #3fb950, #8bc34a, #f7931a, #ff9800, #f85149)" }}>
            <div className="relative h-full">
              <div className="absolute top-0 w-2 h-full rounded-full border-2 border-white" style={{ left: \`calc(\${fg}% - 4px)\`, background: "#fff" }} />
            </div>
          </div>
          <div className="flex justify-between text-xs mt-1" style={{ color: "var(--muted)" }}>
            <span>{t.extremeFear}</span>
            <span>{t.extremeGreed}</span>
          </div>
        </div>
      </div>

      {/* Technical + Fundamental */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-b" style={{ borderColor: "var(--card-border)" }}>
        {/* Technical */}
        <div className="p-5 border-r border-b md:border-b-0" style={{ borderColor: "var(--card-border)" }}>
          <div className="text-xs uppercase tracking-widest mb-3 flex items-center gap-2" style={{ color: "var(--muted)" }}>
            {t.techSignals}
          </div>
          <div className="space-y-2.5">
            {[
              {
                label: t.rsi14,
                value: closes.length > 1 ? rsi.toFixed(0) : "—",
                sub: rsi14.text,
                color: rsi14.color,
                bar: closes.length > 1 ? rsi : 50,
              },
              {
                label: t.mom24h,
                value: fmtPct(change24),
                sub: change24 > 3 ? t.momStrongBull : change24 < -3 ? t.momStrongBear : t.momMod,
                color: change24 >= 0 ? "var(--success)" : "var(--danger)",
                bar: Math.min(100, Math.abs(change24) * 10),
              },
              {
                label: t.trend7d,
                value: fmtPct(change7),
                sub: change7 > 8 ? t.trendStrongUp : change7 < -8 ? t.trendStrongDown : t.trendConsol,
                color: change7 >= 0 ? "var(--success)" : "var(--danger)",
                bar: Math.min(100, Math.abs(change7) * 5),
              },
              {
                label: t.volume24h,
                value: fmtB(volume),
                sub: volume > 30e9 ? t.volAboveAvg : t.volBelowAvg,
                color: volume > 30e9 ? "var(--success)" : "var(--muted)",
                bar: Math.min(100, (volume / 50e9) * 100),
              },
            ].map(item => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-xs" style={{ color: "var(--muted)" }}>{item.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs" style={{ color: "var(--muted)" }}>{item.sub}</span>
                    <span className="text-sm font-bold font-mono" style={{ color: item.color }}>{item.value}</span>
                  </div>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--background)" }}>
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: \`\${item.bar}%\`, background: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fundamental */}
        <div className="p-5">
          <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>
            {t.fundSignals}
          </div>
          <div className="space-y-2.5">
            {[
              {
                label: t.nextHalving,
                value: \`\${halvingDays} \${t.days}\`,
                sub: t.halvingSub,
                color: halvingDays < 400 ? "var(--accent)" : "var(--muted)",
                icon: "⏳",
              },
              {
                label: t.s2fRatio,
                value: S2F_RATIO.toFixed(1),
                sub: t.s2fSub,
                color: "var(--accent)",
                icon: "📐",
              },
              {
                label: t.btcDom,
                value: \`\${dominance.toFixed(1)}%\`,
                sub: dominance > 55 ? t.domHigh : t.domLow,
                color: dominance > 55 ? "var(--success)" : "var(--muted)",
                icon: "👑",
              },
              {
                label: t.mktCap,
                value: fmtB(marketCap),
                sub: marketCap > 1.5e12 ? t.mktCapHigh : t.mktCapGrow,
                color: "var(--foreground)",
                icon: "💹",
              },
            ].map(item => (
              <div key={item.label} className="flex items-start justify-between py-1.5 border-b last:border-0" style={{ borderColor: "var(--card-border)" }}>
                <div className="flex items-center gap-2">
                  <span>{item.icon}</span>
                  <div>
                    <div className="text-xs font-medium" style={{ color: "var(--foreground)" }}>{item.label}</div>
                    <div className="text-xs" style={{ color: "var(--muted)" }}>{item.sub}</div>
                  </div>
                </div>
                <span className="font-mono font-bold text-sm" style={{ color: item.color }}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Key Levels */}
      <div className="p-5 border-b" style={{ borderColor: "var(--card-border)" }}>
        <div className="text-xs uppercase tracking-widest mb-3" style={{ color: "var(--muted)" }}>
          {t.keyLevels}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: t.resistance, value: fmtPrice(levels.resistance), color: "var(--danger)", sub: t.sellZone },
            { label: t.support,    value: fmtPrice(levels.support),    color: "var(--success)", sub: t.buyZone },
            { label: t.high14d,   value: fmtPrice(levels.rangeHigh || price * 1.05), color: "var(--foreground)", sub: t.recentPeak },
            { label: t.low14d,    value: fmtPrice(levels.rangeLow || price * 0.93),  color: "var(--foreground)", sub: t.recentBottom },
          ].map(level => (
            <div key={level.label} className="rounded-lg p-3 text-center" style={{ background: "var(--background)", border: "1px solid var(--card-border)" }}>
              <div className="text-xs mb-1" style={{ color: "var(--muted)" }}>{level.label}</div>
              <div className="font-mono font-bold" style={{ color: level.color }}>\${level.value}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{level.sub}</div>
            </div>
          ))}
        </div>

        {/* Visual price range bar */}
        {price > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-xs mb-1" style={{ color: "var(--muted)" }}>
              <span>{t.support} \${fmtPrice(levels.support)}</span>
              <span className="font-bold" style={{ color: "var(--accent)" }}>{t.current} \${fmtPrice(price)}</span>
              <span>{t.resistance} \${fmtPrice(levels.resistance)}</span>
            </div>
            <div className="relative h-4 rounded-full overflow-hidden" style={{ background: "linear-gradient(90deg, rgba(248,81,73,0.3), rgba(247,147,26,0.3), rgba(63,185,80,0.3))" }}>
              <div className="absolute top-0 h-full w-1 rounded-full" style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent)", left: \`\${Math.min(95, Math.max(5, ((price - levels.support) / (levels.resistance - levels.support)) * 100))}%\` }} />
            </div>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div className="px-5 py-3 flex items-center gap-2" style={{ background: "rgba(247,147,26,0.05)" }}>
        <span className="text-sm">⚠️</span>
        <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>
          <strong style={{ color: "var(--foreground)" }}>
            {t.disclaimerTitle}
          </strong>{" "}
          {t.disclaimerText}
        </p>
      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/components/BTCAnalysisDashboard.tsx', fileContent, 'utf-8');
console.log('Successfully updated BTCAnalysisDashboard.tsx with full 19-language native dictionary!');

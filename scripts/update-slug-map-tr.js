const fs = require("fs");

const trData = {
  "bitcoin-profit-calculator": { trSlug: "bitcoin-kar-hesaplama", nameTr: "Bitcoin Kâr Hesaplama", descTr: "Borsa komisyonları ve işlem ücretleri düşülmüş net Bitcoin kâr veya zararınızı (PnL) anında hesaplayın." },
  "bitcoin-dca-calculator": { trSlug: "bitcoin-dca-hesaplama", nameTr: "Bitcoin DCA Hesaplama", descTr: "Düzenli Bitcoin birikimi (Dolar Maliyet Ortalaması - DCA) stratejinizi geçmiş piyasa verileriyle simüle edin." },
  "satoshi-converter": { trSlug: "satoshi-tl-cevirici", nameTr: "Satoshi TL ve Dolar Çevirici", descTr: "Satoshi birimini Türk Lirası (TRY), Dolar (USD) ve Bitcoin'e (BTC) anlık piyasa kurlarıyla çevirin." },
  "fear-greed-index": { trSlug: "bitcoin-korku-ve-acgozluluk-endeksi", nameTr: "Bitcoin Korku ve Açgözlülük Endeksi", descTr: "Bitcoin piyasa duyarlılığını ve yatırımcı psikolojisini 30 günlük geçmiş grafik ve alım bölgeleriyle inceleyin." },
  "bitcoin-halving-countdown": { trSlug: "bitcoin-halving-geri-sayim", nameTr: "Bitcoin Halving Geri Sayım", descTr: "2028 yılındaki 5. Bitcoin blok ödülü yarılanmasına (halving) kalan süreyi canlı blok verileriyle takip edin." },
  "mining-profitability-calculator": { trSlug: "bitcoin-madencilik-gelir-hesaplama", nameTr: "Bitcoin Madencilik Kârlılık Hesaplama", descTr: "ASIC cihazı, hashrate ve elektrik maliyetine (kWh) göre günlük ve aylık net madencilik kazancınızı hesaplayın." },
  "crypto-roi-calculator": { trSlug: "kripto-roi-hesaplama", nameTr: "Kripto Para ROI Hesaplama", descTr: "Yatırım getiri oranınızı (ROI), kâr çarpanınızı (ör. 5x, 10x) ve komisyonlar sonrası net kazancınızı hesaplayın." },
  "crypto-tax-estimator": { trSlug: "kripto-para-vergi-hesaplama-turkiye", nameTr: "Kripto Para Vergi Hesaplama (Türkiye)", descTr: "Türkiye kripto varlık düzenlemeleri kapsamında alım-satım ve kazançlar için vergi yükümlülüklerinizi öngörün." },
  "what-if-i-bought-bitcoin": { trSlug: "gecmiste-bitcoin-alsaydim", nameTr: "Geçmişte Bitcoin Alsaydım Ne Kadar Ederdi?", descTr: "2011–2024 yılları arasında Bitcoin'e 1.000 TL veya 100 $ yatırmış olsaydınız bugünkü değerini görün." },
  "crypto-liquidation-calculator": { trSlug: "kripto-tasfiye-fiyati-hesaplama", nameTr: "Kripto Tasfiye (Likidasyon) Fiyatı Hesaplama", descTr: "Binance, Bybit ve Türk borsalarında kaldıraçlı Long ve Short vadeli işlemleriniz için tam likidasyon fiyatını bulun." },
  "crypto-staking-calculator": { trSlug: "kripto-staking-gelir-hesaplama", nameTr: "Kripto Staking Gelir Hesaplama", descTr: "Ethereum, Solana ve popüler kripto paralar için yıllık getiri (APY) ve bileşik faiz ile pasif gelir tahmini yapın." },
  "bitcoin-cagr-calculator": { trSlug: "bitcoin-cagr-hesaplama", nameTr: "Bitcoin CAGR (Bileşik Yıllık Büyüme) Hesaplama", descTr: "Bitcoin'in tarihsel bileşik yıllık büyüme oranını hesaplayın ve BIST 100, S&P 500 ve altın getirileriyle kıyaslayın." },
  "crypto-position-size-calculator": { trSlug: "kripto-pozisyon-buyuklugu-hesaplama", nameTr: "Kripto Pozisyon Büyüklüğü Hesaplama", descTr: "Hesap bakiyeniz, %1-2 risk toleransınız ve stop-loss seviyenize göre en uygun işlem hacmini belirleyin." },
  "bitcoin-future-value-calculator": { trSlug: "bitcoin-gelecek-deger-hesaplama", nameTr: "Bitcoin Gelecek Değer Hesaplama", descTr: "Bitcoin'in 200 bin $, 500 bin $ veya 1 milyon $ seviyelerine ulaşması durumunda portföy değerinizi öngörün." },
  "crypto-portfolio-calculator": { trSlug: "kripto-portfoy-hesaplama", nameTr: "Kripto Portföy Takip Hesaplama", descTr: "Cüzdanınızı bağlamadan varlık dağılımınızı, toplam portföy değerinizi ve gerçekleşmemiş kâr/zararınızı takip edin." },
  "bitcoin-currency-converter": { trSlug: "bitcoin-tl-cevirici", nameTr: "Bitcoin TL ve Döviz Çevirici", descTr: "Bitcoin'i Türk Lirası (TRY), Dolar (USD) ve Euro (EUR) kurlarına anlık canlı piyasa fiyatlarıyla dönüştürün." },
  "crypto-unit-converter": { trSlug: "bitcoin-birim-donusturucu", nameTr: "Bitcoin Birim Dönüştürücü", descTr: "Tüm Bitcoin birimleri arasında hızlı dönüşüm: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi." },
  "hash-rate-converter": { trSlug: "hashrate-donusturucu", nameTr: "Hashrate Dönüştürücü", descTr: "Madencilik bilgi işlem gücünü H/s, MH/s, GH/s, TH/s ve EH/s birimleri arasında pratikçe çevirin." },
  "bitcoin-fee-estimator": { trSlug: "bitcoin-transfer-ucreti-hesaplama", nameTr: "Bitcoin Transfer Ücreti (Mempool) Hesaplama", descTr: "Mempool ağ yoğunluğuna göre hızlı veya ekonomik transferler için önerilen sat/vB transfer ücretlerini görün." },
  "bitcoin-address-validator": { trSlug: "bitcoin-adres-dogrulayici", nameTr: "Bitcoin Adres Doğrulayıcı", descTr: "Transfer öncesinde Bitcoin adreslerinin sözdizimini (Legacy, SegWit, Bech32 veya Taproot) kontrol edin." },
  "bitcoin-rainbow-chart": { trSlug: "bitcoin-gokkusagi-grafigi", nameTr: "Bitcoin Gökkuşağı Grafiği (Rainbow Chart)", descTr: "Bitcoin'in logaritmik döngülerini, dip birikim ve aşırı şişkinlik alanlarını gösteren meşhur gökkuşağı grafiği." },
  "bitcoin-ath-calculator": { trSlug: "bitcoin-ath-rekor-hesaplama", nameTr: "Bitcoin ATH Rekor Hesaplama", descTr: "Tarihi zirveden (ATH) olan yüzde düşüşü ve yeni bir tüm zamanlar rekoru için gereken yükseliş oranını ölçün." },
  "bitcoin-inflation-calculator": { trSlug: "bitcoin-enflasyon-hesaplama", nameTr: "Bitcoin Enflasyon Hesaplama", descTr: "Bitcoin'in matematiksel olarak azalan arz enflasyonunu Türk Lirası ve Dolar'ın alım gücü kaybıyla kıyaslayın." },
  "bitcoin-millionaire-calculator": { trSlug: "bitcoin-milyoneri-hesaplama", nameTr: "Bitcoin Milyoneri Hesaplama", descTr: "Gelecekte 1 milyon TL veya 1 milyon Dolar değerinde servete ulaşmak için bugün kaç Bitcoin biriktirmelisiniz?" },
  "bitcoin-sats-goal-calculator": { trSlug: "satoshi-hedef-hesaplama", nameTr: "Satoshi Hedef Birikim Hesaplama", descTr: "1 Milyon Satoshi Kulübüne (0,01 BTC) girmek veya 21 milyon satoshilik hedefi tamamlamak için tasarruf planı oluşturun." },
  "bitcoin-halving-price-calculator": { trSlug: "bitcoin-halving-sonrasi-fiyat-hesaplama", nameTr: "Bitcoin Halving Sonrası Fiyat Hesaplama", descTr: "2012, 2016, 2020 ve 2024 döngülerindeki çarpanlara dayanarak halving sonrası potansiyel zirve fiyatlarını modelleyin." },
  "crypto-leverage-pnl-calculator": { trSlug: "kripto-kaldirac-pnl-hesaplama", nameTr: "Kripto Kaldıraç ve PnL Hesaplama", descTr: "Vadeli işlemlerde 2x'ten 100x'e kadar kaldıraç, teminat miktarı, ROE oranı ve fonlama maliyetlerini simüle edin." },
  "bitcoin-atm-fee-calculator": { trSlug: "bitcoin-atm-komisyon-hesaplama", nameTr: "Bitcoin ATM Komisyon Hesaplama", descTr: "Fiziksel Bitcoin ATM'lerinin nakit alış ve satışlarındaki gerçek komisyonlarını ve döviz makaslarını hesaplayın." },
  "bitcoin-wealth-percentile": { trSlug: "bitcoin-servet-yuzdelik-dilim-hesaplama", nameTr: "Bitcoin Servet Yüzdelik Dilim Hesaplama", descTr: "Cüzdanınızdaki Bitcoin miktarının küresel on-chain varlık dağılımında hangi yüzdelik dilimde yer aldığını öğrenin." },
  "crypto-average-down-calculator": { trSlug: "kripto-maliyet-dusurme-hesaplama", nameTr: "Kripto Maliyet Düşürme (Average Down) Hesaplama", descTr: "Düşüşlerde ek alım yaparak yeni ortalama maliyetinizi ve kâra geçiş (başabaş) noktanızı anında belirleyin." },
  "bitcoin-bear-market-calculator": { trSlug: "bitcoin-ayi-piyasasi-dip-hesaplama", nameTr: "Bitcoin Ayı Piyasası Dip Hesaplama", descTr: "Önceki ayı piyasalarında yaşanan -%84 ve -%77'lik tarihi düşüşleri modelleyerek olası dip birikim aralıklarını analiz edin." },
  "crypto-exchange-fee-calculator": { trSlug: "kripto-borsa-komisyon-karsilastirma", nameTr: "Kripto Borsa Komisyon Karşılaştırma", descTr: "Binance, Paribu, BtcTurk, Bybit ve KuCoin spot alım-satım, piyasa yapıcı ve alıcı komisyon oranlarını karşılaştırın." },
  "bitcoin-stock-to-flow": { trSlug: "bitcoin-stock-to-flow-modeli", nameTr: "Bitcoin Stock-to-Flow Modeli (S2F)", descTr: "PlanB'nin meşhur S2F modeliyle Bitcoin'in kıtlık katsayısına dayalı teorik değerlemesini anlık spot fiyatla kıyaslayın." },
  "bitcoin-retirement-calculator": { trSlug: "bitcoin-emeklilik-fire-hesaplama", nameTr: "Bitcoin ile Erken Emeklilik (FIRE) Hesaplama", descTr: "Bitcoin birikimlerinizle finansal özgürlük ve erken emeklilik (FIRE) hedefinizi güvenli yıllık çekim oranıyla planlayın." },
  "crypto-profit-target-calculator": { trSlug: "kripto-kar-hedefi-take-profit-hesaplama", nameTr: "Kripto Kâr Hedefi (Take Profit) Hesaplama", descTr: "Kademeli kâr realizasyonu (Scale-Out Take Profit) hedeflerinizi ve risk-kazanç oranınızı işleme girmeden planlayın." }
};

const catMap = {
  calculators: "Hesaplayıcılar",
  market: "Piyasa",
  converters: "Dönüştürücüler",
  technical: "Teknik"
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Update interface
content = content.replace(
  "  plSlug: string;\n  nameEn: string;",
  "  plSlug: string;\n  trSlug: string;\n  nameEn: string;"
);
content = content.replace(
  "  namePl: string;\n  descEn: string;",
  "  namePl: string;\n  nameTr: string;\n  descEn: string;"
);
content = content.replace(
  "  descPl: string;\n  icon: string;",
  "  descPl: string;\n  descTr: string;\n  icon: string;"
);
content = content.replace(
  '  categoryPl: "Kalkulatory" | "Rynek" | "Konwertery" | "Techniczne";',
  '  categoryPl: "Kalkulatory" | "Rynek" | "Konwertery" | "Techniczne";\n  categoryTr: "Hesaplayıcılar" | "Piyasa" | "Dönüştürücüler" | "Teknik";'
);

// 2. Add Turkish data to each entry in SLUG_MAP
for (const [enSlug, data] of Object.entries(trData)) {
  const targetPattern = new RegExp(`enSlug:\\s*"${enSlug}",[\\s\\S]*?categoryPl:\\s*"[^"]+",`);
  const match = content.match(targetPattern);
  if (match) {
    let block = match[0];
    block = block.replace(
      /plSlug:\s*"([^"]+)",/,
      `plSlug: "$1",\n    trSlug: "${data.trSlug}",`
    );
    block = block.replace(
      /namePl:\s*"([^"]+)",/,
      `namePl: "$1",\n    nameTr: "${data.nameTr}",`
    );
    block = block.replace(
      /descPl:\s*"([^"]+)",/,
      `descPl: "$1",\n    descTr: "${data.descTr}",`
    );
    const catMatch = block.match(/category:\s*"([^"]+)",/);
    const cat = catMatch ? catMatch[1] : "calculators";
    const catTr = catMap[cat] || "Hesaplayıcılar";
    block = block.replace(
      /categoryPl:\s*"([^"]+)",/,
      `categoryPl: "$1",\n    categoryTr: "${catTr}",`
    );
    content = content.replace(match[0], block);
  }
}

// 3. Add Turkish helper functions at bottom
const helperFunctions = `
export function getMappingByTrSlug(trSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.trSlug === trSlug);
}

export function getTrUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getTrUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getTrUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getTrUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getTrUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getTrUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getTrUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getTrUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getEnUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getItUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getNlUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getPlUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}
`;

content += helperFunctions;
fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Updated src/lib/slug-map.ts with Turkish 9-way mappings!");
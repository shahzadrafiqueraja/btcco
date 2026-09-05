const fs = require("fs");

const idData = {
  "bitcoin-profit-calculator": { idSlug: "kalkulator-keuntungan-bitcoin", nameId: "Kalkulator Keuntungan Bitcoin", descId: "Hitung laba bersih atau rugi (PnL) Bitcoin dengan pengurangan biaya perdagangan dan komisi exchange." },
  "bitcoin-dca-calculator": { idSlug: "kalkulator-dca-bitcoin", nameId: "Kalkulator DCA Bitcoin", descId: "Simulasikan strategi nabung rutin (Dollar Cost Averaging - DCA) Bitcoin menggunakan data harga historis riil." },
  "satoshi-converter": { idSlug: "konverter-satoshi-rupiah", nameId: "Konverter Satoshi ke Rupiah", descId: "Konversi Satoshi ke Rupiah (IDR), USD, dan Bitcoin (BTC) secara instan dengan kurs live dan tabel unit." },
  "fear-greed-index": { idSlug: "indeks-fear-greed-bitcoin", nameId: "Indeks Fear & Greed Bitcoin", descId: "Pantau psikologi dan sentimen pasar kripto hari ini dengan grafik riwayat 30 hari dan level beli strategis." },
  "bitcoin-halving-countdown": { idSlug: "hitung-mundur-halving-bitcoin", nameId: "Hitung Mundur Halving Bitcoin", descId: "Pantau hitung mundur live menuju Bitcoin halving ke-5 tahun 2028 berdasarkan data blockchain waktu nyata." },
  "mining-profitability-calculator": { idSlug: "kalkulator-profit-mining-bitcoin", nameId: "Kalkulator Profitabilitas Mining Bitcoin", descId: "Hitung pendapatan dan laba bersih harian dari mining ASIC berdasarkan hashrate dan tarif listrik (Rp/kWh)." },
  "crypto-roi-calculator": { idSlug: "kalkulator-roi-kripto", nameId: "Kalkulator ROI Kripto", descId: "Hitung return on investment (ROI), laba bersih setelah biaya, dan kelipatan modal untuk transaksi kripto Anda." },
  "crypto-tax-estimator": { idSlug: "kalkulator-pajak-kripto-indonesia", nameId: "Kalkulator Pajak Kripto Indonesia", descId: "Estimasi PPh final (0,1% atau 0,2%) dan PPN transaksi kripto sesuai peraturan Bappebti dan Ditjen Pajak." },
  "crypto-liquidation-calculator": { idSlug: "kalkulator-likuidasi-kripto", nameId: "Kalkulator Harga Likuidasi Kripto", descId: "Ketahui harga likuidasi pasti dan jarak aman untuk posisi trading leverage long dan short Anda di bursa futures." },
  "what-if-i-bought-bitcoin": { idSlug: "bagaimana-jika-beli-bitcoin-dulu", nameId: "Bagaimana Jika Beli Bitcoin Dulu?", descId: "Lihat berapa nilai investasi Rp 1 juta atau $100 pada Bitcoin jika dibeli antara tahun 2011 hingga 2024." },
  "crypto-leverage-pnl-calculator": { idSlug: "kalkulator-leverage-pnl-kripto", nameId: "Kalkulator Leverage & PnL Kripto", descId: "Hitung potensi keuntungan, risiko kerugian maksimum, dan margin yang dibutuhkan untuk trading futures leverage 2x-100x." },
  "bitcoin-cagr-calculator": { idSlug: "kalkulator-cagr-bitcoin", nameId: "Kalkulator CAGR Bitcoin", descId: "Ukur tingkat pertumbuhan tahunan majemuk (CAGR) Bitcoin dan bandingkan kinerjanya dengan emas dan IHSG." },
  "bitcoin-future-value-calculator": { idSlug: "kalkulator-nilai-masa-depan-bitcoin", nameId: "Kalkulator Nilai Masa Depan Bitcoin", descId: "Proyeksikan nilai portofolio Anda jika harga Bitcoin mencapai $200.000, $500.000, atau $1 juta per koin." },
  "crypto-portfolio-calculator": { idSlug: "kalkulator-portofolio-kripto", nameId: "Kalkulator Portofolio Kripto", descId: "Lacak alokasi aset, nilai total portofolio, dan laba rugi belum terealisasi tanpa perlu menghubungkan dompet." },
  "bitcoin-currency-converter": { idSlug: "konverter-mata-uang-bitcoin-idr", nameId: "Konverter Mata Uang Bitcoin IDR", descId: "Konversi Bitcoin ke Rupiah (IDR), Dolar (USD), dan Euro dengan kurs pasar langsung waktu nyata." },
  "crypto-unit-converter": { idSlug: "konverter-unit-bitcoin", nameId: "Konverter Unit Bitcoin", descId: "Konversi cepat semua denominasi Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi." },
  "hash-rate-converter": { idSlug: "konverter-hashrate-bitcoin", nameId: "Konverter Hashrate Bitcoin", descId: "Konversi kekuatan komputasi mining antara H/s, KH/s, MH/s, GH/s, TH/s, PH/s, dan EH/s." },
  "bitcoin-fee-estimator": { idSlug: "kalkulator-biaya-transaksi-bitcoin", nameId: "Kalkulator Biaya Transaksi Bitcoin (Mempool)", descId: "Dapatkan rekomendasi biaya jaringan dalam sat/vB dari mempool untuk transaksi cepat, standar, atau hemat." },
  "bitcoin-address-validator": { idSlug: "validator-alamat-bitcoin", nameId: "Validator Alamat Bitcoin", descId: "Periksa validitas sintaks dan format alamat Bitcoin (Legacy, SegWit, Native SegWit Bech32, dan Taproot)." },
  "bitcoin-rainbow-chart": { idSlug: "grafik-pelangi-bitcoin", nameId: "Grafik Pelangi Bitcoin (Rainbow Chart)", descId: "Analisis siklus pasar jangka panjang dan zona akumulasi terbaik Bitcoin menggunakan pita kurva logaritmik." },
  "bitcoin-ath-calculator": { idSlug: "kalkulator-ath-rekor-tertinggi-bitcoin", nameId: "Kalkulator ATH Rekor Tertinggi Bitcoin", descId: "Hitung persentase penurunan dari rekor tertinggi (ATH) dan kenaikan yang dibutuhkan untuk mencapai rekor baru." },
  "bitcoin-inflation-calculator": { idSlug: "kalkulator-inflasi-bitcoin", nameId: "Kalkulator Inflasi Bitcoin", descId: "Bandingkan laju inflasi penerbitan pasokan Bitcoin yang terus menurun dengan pelemahan daya beli mata uang fiat." },
  "bitcoin-millionaire-calculator": { idSlug: "kalkulator-miliarder-bitcoin", nameId: "Kalkulator Miliarder Bitcoin", descId: "Hitung berapa banyak Bitcoin yang Anda butuhkan untuk menjadi miliarder dalam Rupiah (Rp 1 Miliar) atau Dolar." },
  "bitcoin-sats-goal-calculator": { idSlug: "kalkulator-target-satoshi", nameId: "Kalkulator Target Akumulasi Satoshi", descId: "Rencanakan tabungan harian Anda untuk bergabung dengan Klub 1 Juta Satoshi (0,01 BTC) atau lebih." },
  "crypto-average-down-calculator": { idSlug: "kalkulator-average-down-kripto", nameId: "Kalkulator Average Down Kripto", descId: "Hitung harga beli rata-rata baru dan target break-even saat membeli koin tambahan saat harga terkoreksi turun." },
  "crypto-position-size-calculator": { idSlug: "kalkulator-ukuran-posisi-kripto", nameId: "Kalkulator Ukuran Posisi & Risiko Kripto", descId: "Hitung ukuran posisi optimal dan batasan risiko per trade berdasarkan saldo akun dan jarak stop loss." },
  "crypto-profit-target-calculator": { idSlug: "kalkulator-target-profit-take-profit", nameId: "Kalkulator Target Profit (Take Profit) Kripto", descId: "Tetapkan target take-profit bertahap dan hitung akumulasi keuntungan modal di setiap level harga." },
  "crypto-exchange-fee-calculator": { idSlug: "perbandingan-biaya-exchange-kripto", nameId: "Perbandingan Biaya Exchange Kripto", descId: "Bandingkan biaya trading maker dan taker antara Indodax, Tokocrypto, Binance, Bybit, dan exchange lainnya." },
  "bitcoin-stock-to-flow": { idSlug: "model-stock-to-flow-bitcoin", nameId: "Model Stock-to-Flow (S2F) Bitcoin", descId: "Evaluasi model kelangkaan Stock-to-Flow legendaris dari PlanB dan proyeksi harga Bitcoin jangka panjang." },
  "crypto-staking-calculator": { idSlug: "kalkulator-imbal-hasil-staking-kripto", nameId: "Kalkulator Imbal Hasil Staking Kripto", descId: "Hitung bunga majemuk tahunan (APY) dan passive income dari staking Ethereum, Solana, Cardano, dll." },
  "bitcoin-atm-fee-calculator": { idSlug: "kalkulator-biaya-atm-bitcoin", nameId: "Kalkulator Biaya ATM Bitcoin", descId: "Hitung total biaya transaksi dan selisih kurs saat membeli Bitcoin tunai di ATM kripto fisik." },
  "bitcoin-bear-market-calculator": { idSlug: "kalkulator-dasar-bear-market-bitcoin", nameId: "Kalkulator Dasar Bear Market Bitcoin", descId: "Analisis koreksi historis pasar bear terdahulu (-84%, -77%) untuk memperkirakan potensi dasar siklus." },
  "bitcoin-halving-price-calculator": { idSlug: "kalkulator-harga-pasca-halving-bitcoin", nameId: "Kalkulator Harga Pasca-Halving Bitcoin", descId: "Estimasi kelipatan kenaikan harga pada 6, 12, dan 18 bulan setelah peristiwa halving Bitcoin sebelumnya." },
  "bitcoin-wealth-percentile": { idSlug: "kalkulator-persentil-kekayaan-bitcoin", nameId: "Kalkulator Persentil Kekayaan Bitcoin", descId: "Ketahui peringkat persentil dompet Bitcoin Anda di tingkat dunia berdasarkan data on-chain blockchain." },
  "bitcoin-retirement-calculator": { idSlug: "kalkulator-pensiun-fire-bitcoin", nameId: "Kalkulator Pensiun & FIRE Bitcoin", descId: "Hitung berapa banyak Bitcoin yang Anda perlukan untuk pensiun dini mandiri finansial (FIRE)." }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add idSlug, nameId, descId, categoryId to ToolSlugMapping interface
content = content.replace(
  "  roSlug: string;\n",
  "  roSlug: string;\n  idSlug: string;\n"
);
content = content.replace(
  "  nameRo: string;\n",
  "  nameRo: string;\n  nameId: string;\n"
);
content = content.replace(
  "  descRo: string;\n",
  "  descRo: string;\n  descId: string;\n"
);
content = content.replace(
  '  categoryRo: "Calculatoare" | "Piață" | "Convertoare" | "Tehnic";\n',
  '  categoryRo: "Calculatoare" | "Piață" | "Convertoare" | "Tehnic";\n  categoryId: "Kalkulator" | "Pasar" | "Konverter" | "Teknis";\n'
);

// 2. Add Indonesian fields to each tool mapping object
for (const [enSlug, data] of Object.entries(idData)) {
  const targetRegex = new RegExp(`enSlug: "${enSlug}",[\\s\\S]*?categoryRo: "[^"]+",`);
  content = content.replace(targetRegex, (match) => {
    let catId = "Kalkulator";
    if (match.includes('category: "market"')) catId = "Pasar";
    else if (match.includes('category: "converters"')) catId = "Konverter";
    else if (match.includes('category: "technical"')) catId = "Teknis";

    return match
      .replace(/roSlug: "([^"]+)",/, `roSlug: "$1",\n    idSlug: "${data.idSlug}",`)
      .replace(/nameRo: "([^"]+)",/, `nameRo: "$1",\n    nameId: "${data.nameId}",`)
      .replace(/descRo: "([^"]+)",/, `descRo: "$1",\n    descId: "${data.descId}",`)
      .replace(/categoryRo: "([^"]+)",/, `categoryRo: "$1",\n    categoryId: "${catId}",`);
  });
}

// 3. Add helper functions for Indonesian
const idHelpers = `
export function getMappingByIdSlug(idSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.idSlug === idSlug);
}

export function getIdUrlForEnSlug(enSlug: string): string {
  const m = getMappingByEnSlug(enSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForEsSlug(esSlug: string): string {
  const m = getMappingByEsSlug(esSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForDeSlug(deSlug: string): string {
  const m = getMappingByDeSlug(deSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForFrSlug(frSlug: string): string {
  const m = getMappingByFrSlug(frSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForPtSlug(ptSlug: string): string {
  const m = getMappingByPtSlug(ptSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForItSlug(itSlug: string): string {
  const m = getMappingByItSlug(itSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForNlSlug(nlSlug: string): string {
  const m = getMappingByNlSlug(nlSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForPlSlug(plSlug: string): string {
  const m = getMappingByPlSlug(plSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForTrSlug(trSlug: string): string {
  const m = getMappingByTrSlug(trSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForSvSlug(svSlug: string): string {
  const m = getMappingBySvSlug(svSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getIdUrlForRoSlug(roSlug: string): string {
  const m = getMappingByRoSlug(roSlug);
  return m ? \`/id/alat/\${m.idSlug}\` : "/id/alat";
}

export function getEnUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/tools/\${m.enSlug}\` : "/tools";
}

export function getEsUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/es/herramientas/\${m.esSlug}\` : "/es/herramientas";
}

export function getDeUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/de/werkzeuge/\${m.deSlug}\` : "/de/werkzeuge";
}

export function getFrUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/fr/outils/\${m.frSlug}\` : "/fr/outils";
}

export function getPtUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/pt/ferramentas/\${m.ptSlug}\` : "/pt/ferramentas";
}

export function getItUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/it/strumenti/\${m.itSlug}\` : "/it/strumenti";
}

export function getNlUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/nl/tools/\${m.nlSlug}\` : "/nl/tools";
}

export function getPlUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/pl/narzedzia/\${m.plSlug}\` : "/pl/narzedzia";
}

export function getTrUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/tr/araclar/\${m.trSlug}\` : "/tr/araclar";
}

export function getSvUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/sv/verktyg/\${m.svSlug}\` : "/sv/verktyg";
}

export function getRoUrlForIdSlug(idSlug: string): string {
  const m = getMappingByIdSlug(idSlug);
  return m ? \`/ro/instrumente/\${m.roSlug}\` : "/ro/instrumente";
}
`;

content += idHelpers;

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated slug-map.ts with Indonesian mappings and 12-way helpers!");

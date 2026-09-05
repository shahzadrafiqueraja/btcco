const fs = require("fs");
const { SLUG_MAP } = require("../src/lib/slug-map.ts");

const idToolSeoData = {
  "kalkulator-keuntungan-bitcoin": {
    title: "Kalkulator Keuntungan Bitcoin — Hitung Laba Bersih & PnL Real-Time | BTCCO",
    desc: "Hitung laba bersih atau rugi (PnL) Bitcoin dalam Rupiah (IDR) dan USD dengan pengurangan biaya perdagangan dan komisi exchange secara otomatis.",
    kw: ["kalkulator keuntungan bitcoin", "hitung profit crypto", "kalkulator pnl bitcoin", "keuntungan trading btc idr", "perhitungan laba rugi bitcoin"]
  },
  "kalkulator-dca-bitcoin": {
    title: "Kalkulator DCA Bitcoin — Simulasi Nabung Rutin Crypto | BTCCO",
    desc: "Simulasikan strategi nabung rutin (Dollar Cost Averaging - DCA) Bitcoin menggunakan data harga historis riil. Bandingkan dengan beli sekaligus (lump sum).",
    kw: ["kalkulator dca bitcoin", "nabung rutin bitcoin indonesia", "dca crypto idr", "strategi dca btc", "simulasi investasi rutin bitcoin"]
  },
  "konverter-satoshi-rupiah": {
    title: "Konverter Satoshi ke Rupiah — Kurs Live Satoshi, Bitcoin & IDR | BTCCO",
    desc: "Konversi Satoshi ke Rupiah (IDR), USD, dan Bitcoin (BTC) secara instan dengan kurs live dan tabel lengkap denominasi unit Bitcoin.",
    kw: ["konverter satoshi rupiah", "1 satoshi berapa rupiah", "satoshi ke idr", "harga satoshi hari ini", "konversi btc ke satoshi"]
  },
  "indeks-fear-greed-bitcoin": {
    title: "Indeks Fear & Greed Bitcoin Hari Ini — Sentimen Pasar Kripto | BTCCO",
    desc: "Pantau psikologi dan sentimen pasar kripto hari ini dengan grafik riwayat 30 hari dan level beli/jual strategis saat pasar takut ekstrem.",
    kw: ["indeks fear greed bitcoin", "fear and greed index crypto hari ini", "sentimen pasar kripto indonesia", "kapan beli bitcoin", "indikator ketakutan bitcoin"]
  },
  "hitung-mundur-halving-bitcoin": {
    title: "Hitung Mundur Halving Bitcoin 2028 — Blok & Reward | BTCCO",
    desc: "Pantau hitung mundur live menuju Bitcoin halving ke-5 tahun 2028 berdasarkan data blockchain waktu nyata. Cek sisa blok dan riwayat reward per blok.",
    kw: ["hitung mundur halving bitcoin", "kapan halving bitcoin 2028", "bitcoin halving countdown indonesia", "reward blok btc", "siklus 4 tahun bitcoin"]
  },
  "kalkulator-profit-mining-bitcoin": {
    title: "Kalkulator Profitabilitas Mining Bitcoin — Pendapatan ASIC & Listrik | BTCCO",
    desc: "Hitung pendapatan dan laba bersih harian dari mining ASIC berdasarkan hashrate, daya listrik (Watt), dan tarif listrik PLN (Rp/kWh).",
    kw: ["kalkulator profit mining bitcoin", "apakah mining btc menguntungkan", "profit mining asic indonesia", "biaya listrik mining kripto", "penghasilan tambang bitcoin"]
  },
  "kalkulator-roi-kripto": {
    title: "Kalkulator ROI Kripto — Return on Investment & Kelipatan Modal | BTCCO",
    desc: "Hitung return on investment (ROI), laba bersih setelah biaya fee, dan kelipatan modal untuk seluruh transaksi investasi kripto Anda.",
    kw: ["kalkulator roi kripto", "cara hitung roi crypto", "kelipatan profit bitcoin", "rumus roi investasi kripto", "persentase keuntungan btc"]
  },
  "kalkulator-pajak-kripto-indonesia": {
    title: "Kalkulator Pajak Kripto Indonesia 2026 — PPh Final & PPN PMK 68 | BTCCO",
    desc: "Estimasi PPh final (0,1% atau 0,2%) dan PPN transaksi aset kripto sesuai aturan PMK 68/PMK.03/2022 Ditjen Pajak dan Bappebti.",
    kw: ["kalkulator pajak kripto indonesia", "pajak crypto bappebti", "pph final aset kripto", "tarif pajak bitcoin indonesia", "lapor spt pajak kripto"]
  },
  "kalkulator-likuidasi-kripto": {
    title: "Kalkulator Harga Likuidasi Kripto — Posisi Long & Short Futures | BTCCO",
    desc: "Ketahui harga likuidasi pasti dan jarak aman untuk posisi trading leverage long dan short Anda di bursa futures seperti Binance, Bybit, dan Tokocrypto.",
    kw: ["kalkulator likuidasi kripto", "harga likuidasi futures btc", "cara hindari likuidasi margin", "perhitungan margin terisolasi", "jarak likuidasi leverage"]
  },
  "bagaimana-jika-beli-bitcoin-dulu": {
    title: "Bagaimana Jika Beli Bitcoin Dulu? — Mesin Waktu Investasi BTC | BTCCO",
    desc: "Lihat berapa nilai investasi Rp 1 juta atau $100 pada Bitcoin jika dibeli antara tahun 2011 hingga 2024. Data riil pengembalian historis.",
    kw: ["bagaimana jika beli bitcoin dulu", "harga bitcoin zaman dulu", "investasi 1 juta di bitcoin 2015", "mesin waktu bitcoin", "keuntungan historis btc"]
  },
  "kalkulator-leverage-pnl-kripto": {
    title: "Kalkulator Leverage & PnL Kripto — Margin, ROE & Risiko | BTCCO",
    desc: "Hitung potensi keuntungan, risiko kerugian maksimum, dan margin yang dibutuhkan untuk trading futures leverage 2x hingga 100x.",
    kw: ["kalkulator leverage pnl kripto", "hitung margin trading futures", "roe trading leverage bitcoin", "kalkulator untung rugi leverage", "risiko trading leverage btc"]
  },
  "kalkulator-cagr-bitcoin": {
    title: "Kalkulator CAGR Bitcoin — Laju Pertumbuhan Tahunan Majemuk | BTCCO",
    desc: "Ukur tingkat pertumbuhan tahunan majemuk (CAGR) Bitcoin dan bandingkan kinerjanya dengan emas, properti, dan Indeks Saham IHSG.",
    kw: ["kalkulator cagr bitcoin", "pertumbuhan majemuk btc", "return tahunan rata-rata bitcoin", "bitcoin vs emas vs ihsg", "cagr investasi aset kripto"]
  },
  "kalkulator-nilai-masa-depan-bitcoin": {
    title: "Kalkulator Nilai Masa Depan Bitcoin — Proyeksi Portofolio BTC | BTCCO",
    desc: "Proyeksikan nilai portofolio Anda jika harga Bitcoin mencapai $200.000, $500.000, atau $1 juta per koin berdasarkan estimasi waktu.",
    kw: ["kalkulator nilai masa depan bitcoin", "proyeksi harga btc 2030", "jika bitcoin tembus 1 juta dollar", "nilai portofolio btc masa depan", "target harga bitcoin"]
  },
  "kalkulator-portofolio-kripto": {
    title: "Kalkulator Portofolio Kripto — Alokasi Aset & PnL Belum Terealisasi | BTCCO",
    desc: "Lacak alokasi aset, nilai total portofolio, dan laba rugi belum terealisasi secara aman tanpa perlu menghubungkan dompet atau API pribadi.",
    kw: ["kalkulator portofolio kripto", "pelacak portofolio aset crypto", "alokasi modal btc eth altcoin", "total nilai portofolio kripto", "hitung pnl portofolio"]
  },
  "konverter-mata-uang-bitcoin-idr": {
    title: "Konverter Mata Uang Bitcoin IDR — Kurs Live BTC ke Rupiah | BTCCO",
    desc: "Konversi Bitcoin ke Rupiah (IDR), Dolar (USD), dan Euro dengan kurs pasar langsung waktu nyata dan pembaruan otomatis setiap menit.",
    kw: ["konverter mata uang bitcoin idr", "1 btc berapa rupiah hari ini", "kurs btc idr live", "harga bitcoin rupiah terbaru", "beli bitcoin pakai rupiah"]
  },
  "konverter-unit-bitcoin": {
    title: "Konverter Unit Bitcoin — BTC, mBTC, Bits & Satoshi | BTCCO",
    desc: "Konversi cepat semua denominasi Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi secara akurat dan mudah.",
    kw: ["konverter unit bitcoin", "satuan pecahan bitcoin", "apa itu satoshi dan mbtc", "konversi bits ke bitcoin", "tabel unit mata uang btc"]
  },
  "konverter-hashrate-bitcoin": {
    title: "Konverter Hashrate Bitcoin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    desc: "Konversi kekuatan komputasi mining antara H/s, KH/s, MH/s, GH/s, TH/s, PH/s, dan EH/s dengan formula metrik standar industri mining.",
    kw: ["konverter hashrate bitcoin", "satuan daya komputasi mining", "th s ke eh s konversi", "arti hashrate dalam tambang btc", "kalkulator hashrate mining"]
  },
  "kalkulator-biaya-transaksi-bitcoin": {
    title: "Kalkulator Biaya Transaksi Bitcoin (Mempool) — sat/vB Live | BTCCO",
    desc: "Dapatkan rekomendasi biaya jaringan dalam sat/vB dari mempool untuk transaksi cepat, standar, atau hemat agar konfirmasi kilat tanpa macet.",
    kw: ["kalkulator biaya transaksi bitcoin", "biaya transfer btc murah", "fee mempool rekomendasi sat vb", "berapa biaya kirim bitcoin", "ongkos kirim btc sekarang"]
  },
  "validator-alamat-bitcoin": {
    title: "Validator Alamat Bitcoin — Legacy, SegWit, Bech32 & Taproot | BTCCO",
    desc: "Periksa validitas sintaks dan format alamat Bitcoin (Base58, SegWit Bech32, dan Taproot) sebelum mengirim dana untuk mencegah kehilangan aset.",
    kw: ["validator alamat bitcoin", "cek validitas alamat btc", "format alamat bitcoin benar", "apakah alamat btc ini valid", "verifikasi address taproot segwit"]
  },
  "grafik-pelangi-bitcoin": {
    title: "Grafik Pelangi Bitcoin (Rainbow Chart) — Siklus & Zona Akumulasi | BTCCO",
    desc: "Analisis siklus pasar jangka panjang dan zona akumulasi terbaik Bitcoin menggunakan pita kurva logaritmik legendaris.",
    kw: ["grafik pelangi bitcoin", "rainbow chart btc indonesia", "zona beli terbaik bitcoin", "siklus pasar kripto jangka panjang", "evaluasi valuasi harga btc"]
  },
  "kalkulator-ath-rekor-tertinggi-bitcoin": {
    title: "Kalkulator ATH Rekor Tertinggi Bitcoin — Diskon & Target Baru | BTCCO",
    desc: "Hitung persentase penurunan dari rekor tertinggi (ATH) dan kenaikan yang dibutuhkan untuk mencapai rekor baru.",
    kw: ["kalkulator ath rekor tertinggi bitcoin", "berapa persen btc turun dari ath", "rekor harga tertinggi bitcoin all time high", "kenaikan menuju ath baru", "diskon harga bitcoin saat ini"]
  },
  "kalkulator-inflasi-bitcoin": {
    title: "Kalkulator Inflasi Bitcoin — Emisi Pasokan BTC vs Penurunan Rupiah | BTCCO",
    desc: "Bandingkan laju inflasi penerbitan pasokan Bitcoin yang terus menurun secara matematis dengan pelemahan daya beli mata uang fiat.",
    kw: ["kalkulator inflasi bitcoin", "tingkat inflasi pasokan btc", "lindung nilai inflasi rupiah btc", "kebijakan moneter terbatas 21 juta", "daya beli bitcoin jangka panjang"]
  },
  "kalkulator-miliarder-bitcoin": {
    title: "Kalkulator Miliarder Bitcoin — Berapa BTC untuk Jadi Miliarder? | BTCCO",
    desc: "Hitung berapa banyak Bitcoin yang Anda butuhkan untuk menjadi miliarder dalam Rupiah (Rp 1 Miliar / Rp 10 Miliar) atau Dolar.",
    kw: ["kalkulator miliarder bitcoin", "berapa koin bitcoin untuk jadi kaya", "kebebasan finansial dengan btc", "cara jadi miliarder rupiah crypto", "akumulasi koin menuju miliarder"]
  },
  "kalkulator-target-satoshi": {
    title: "Kalkulator Target Akumulasi Satoshi — Rencana 1 Juta Sats | BTCCO",
    desc: "Rencanakan tabungan harian Anda untuk bergabung dengan Klub 1 Juta Satoshi (0,01 BTC) atau lebih dengan disiplin dan terukur.",
    kw: ["kalkulator target satoshi", "rencana nabung 1 juta satoshi", "klub miliarder satoshi", "stacking sats indonesia", "tabungan satoshi harian"]
  },
  "kalkulator-harga-pasca-halving-bitcoin": {
    title: "Kalkulator Harga Pasca-Halving Bitcoin — Multiplier Siklus Riil | BTCCO",
    desc: "Estimasi kelipatan kenaikan harga pada 6, 12, dan 18 bulan setelah peristiwa halving Bitcoin sebelumnya untuk memproyeksikan puncak siklus.",
    kw: ["kalkulator harga pasca halving bitcoin", "multiplier reli setelah halving btc", "puncak siklus pasar kripto bull run", "efek kelangkaan pasokan halving", "analisis siklus 4 tahunan btc"]
  },
  "kalkulator-imbal-hasil-staking-kripto": {
    title: "Kalkulator Imbal Hasil Staking Kripto — Bunga Majemuk APY | BTCCO",
    desc: "Hitung bunga majemuk tahunan (APY) dan passive income dari staking Ethereum, Solana, Cardano, dan koin Proof-of-Stake lainnya.",
    kw: ["kalkulator imbal hasil staking kripto", "passive income dari staking crypto", "hitung bunga tahunan apy staking", "staking eth sol idr", "keuntungan validasi koin pos"]
  },
  "kalkulator-biaya-atm-bitcoin": {
    title: "Kalkulator Biaya ATM Bitcoin — Komisi BTM vs Exchange Online | BTCCO",
    desc: "Hitung total biaya transaksi dan selisih kurs (spread) saat membeli Bitcoin tunai di ATM kripto fisik (BTM) dibandingkan exchange digital.",
    kw: ["kalkulator biaya atm bitcoin", "biaya beli btc di btm", "perbandingan atm bitcoin vs bursa", "spread kurs mesin atm crypto", "komisi beli tunai bitcoin"]
  },
  "kalkulator-persentil-kekayaan-bitcoin": {
    title: "Kalkulator Persentil Kekayaan Bitcoin — Peringkat On-Chain Global | BTCCO",
    desc: "Ketahui peringkat persentil dompet Bitcoin Anda di tingkat dunia berdasarkan data distribusi alamat blockchain waktu nyata.",
    kw: ["kalkulator persentil kekayaan bitcoin", "top 1 persen pemilik bitcoin dunia", "peringkat saldo dompet btc", "distribusi koin on chain btc", "apakah saldo bitcoin saya tergolong banyak"]
  },
  "kalkulator-average-down-kripto": {
    title: "Kalkulator Average Down Kripto — Harga Rata-Rata & Break-Even | BTCCO",
    desc: "Hitung harga beli rata-rata baru dan target break-even saat membeli koin tambahan saat harga terkoreksi turun (buy the dip).",
    kw: ["kalkulator average down kripto", "cara hitung average down btc", "harga beli rata rata crypto", "break even buy the dip", "strategi menurunkan harga modal btc"]
  },
  "kalkulator-dasar-bear-market-bitcoin": {
    title: "Kalkulator Dasar Bear Market Bitcoin — Koreksi Siklus Historis | BTCCO",
    desc: "Analisis koreksi historis pasar bear terdahulu (-84%, -77%) untuk memperkirakan potensi dasar siklus dan zona beli terbaik.",
    kw: ["kalkulator dasar bear market bitcoin", "titik terendah btc bear market", "penurunan historis siklus crypto", "kapan pasar bear berakhir", "zona akumulasi dasar btc"]
  },
  "perbandingan-biaya-exchange-kripto": {
    title: "Perbandingan Biaya Exchange Kripto — Maker, Taker & Spread | BTCCO",
    desc: "Bandingkan biaya trading maker dan taker antara Indodax, Tokocrypto, Binance, Bybit, dan exchange lainnya untuk meminimalkan pengeluaran.",
    kw: ["perbandingan biaya exchange kripto", "exchange kripto termurah di indonesia", "fee trading indodax tokocrypto binance", "maker taker fee btc", "hemat biaya transaksi crypto"]
  },
  "model-stock-to-flow-bitcoin": {
    title: "Model Stock-to-Flow (S2F) Bitcoin — Kelangkaan & Valuasi PlanB | BTCCO",
    desc: "Evaluasi model kelangkaan Stock-to-Flow legendaris dari PlanB dan proyeksi harga Bitcoin jangka panjang berdasarkan rasio stok dan emisi tahunan.",
    kw: ["model stock to flow bitcoin", "s2f btc planb", "kelangkaan matematis bitcoin s2f", "proyeksi harga btc model rasio", "valuasi stock to flow emas dan btc"]
  },
  "kalkulator-pensiun-fire-bitcoin": {
    title: "Kalkulator Pensiun & FIRE Bitcoin — Rencana Mandiri Finansial | BTCCO",
    desc: "Hitung berapa banyak Bitcoin yang Anda perlukan untuk pensiun dini mandiri finansial (FIRE) berdasarkan tingkat penarikan aman tahunan.",
    kw: ["kalkulator pensiun fire bitcoin", "kebebasan finansial fire crypto indonesia", "pensiun dini dengan aset bitcoin", "berapa btc untuk pensiun", "strategi penarikan modal aman btc"]
  },
  "kalkulator-ukuran-posisi-kripto": {
    title: "Kalkulator Ukuran Posisi & Risiko Kripto — Position Sizing & Stop Loss | BTCCO",
    desc: "Hitung ukuran posisi optimal dan batasan risiko per trade berdasarkan saldo akun, toleransi risiko modal, dan jarak stop loss teknikal.",
    kw: ["kalkulator ukuran posisi kripto", "position sizing risk management", "cara hitung lot posisi crypto", "manajemen risiko trading bitcoin", "stop loss persentase akun"]
  },
  "kalkulator-target-profit-take-profit": {
    title: "Kalkulator Target Profit (Take Profit) Kripto — Target Bertahap | BTCCO",
    desc: "Tetapkan target take-profit bertahap dan hitung akumulasi keuntungan modal serta rasio risk/reward di setiap level harga target.",
    kw: ["kalkulator target profit take profit", "cara pasang target take profit bertahap", "rasio risk reward trading kripto", "kalkulator target jual bitcoin", "strategi take profit bertingkat"]
  }
};

console.log("Generating Indonesian SEO, Content, and FAQ registries...");

// 1. tool-seo-id.ts
let seoIdTs = `import type { Metadata } from "next";
import { getMappingByIdSlug } from "./slug-map";

export interface ToolSEOMetaId {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataId(idSlug: string, meta: ToolSEOMetaId): Metadata {
  const mapping = getMappingByIdSlug(idSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;
  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;
  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;
  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;
  const roUrl = mapping ? \`\${SITE}/ro/instrumente/\${mapping.roSlug}\` : \`\${SITE}/ro/instrumente\`;
  const idUrl = \`\${SITE}/id/alat/\${idSlug}\`;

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
      canonical: idUrl,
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
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: idUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "id_ID",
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

export function buildWebAppSchemaId(idSlug: string, meta: ToolSEOMetaId) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/id/alat/\${idSlug}\`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "IDR",
    },
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: \`\${SITE}/id/tentang-kami\`,
      jobTitle: "Pengembang Web, Pakar SEO & Trader Kripto Aktif",
    },
  };
}

export function buildBreadcrumbSchemaId(idSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Beranda",
        item: \`\${SITE}/id\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Alat",
        item: \`\${SITE}/id/alat\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/id/alat/\${idSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_ID: Record<string, ToolSEOMetaId> = {
`;

for (const m of SLUG_MAP) {
  const data = idToolSeoData[m.idSlug];
  if (!data) {
    console.error("Missing SEO data for idSlug:", m.idSlug);
    process.exit(1);
  }
  seoIdTs += `  "${m.idSlug}": {
    title: "${data.title}",
    description: "${data.desc}",
    keywords: ${JSON.stringify(data.kw)},
  },
`;
}
seoIdTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-id.ts", seoIdTs, "utf-8");

// 2. tool-content-id.ts
let contentIdTs = `// Indonesian Educational Content Registry for all 35 Tools
// Ditulis oleh: Jawad JD — Pengembang Web, Pakar SEO (14 tahun pengalaman) & Trader Kripto Aktif

export interface ToolContentItemId {
  title: string;
  subtitle: string;
  h2: string;
  intro: string;
  formulaTitle: string;
  formulaText: string;
  exampleTitle: string;
  exampleText: string;
  traderPerspectiveTitle: string;
  traderPerspectiveText: string;
  limitationsTitle: string;
  limitationsText: string;
}

export const TOOL_CONTENT_ID: Record<string, ToolContentItemId> = {
`;

for (const m of SLUG_MAP) {
  contentIdTs += `  "${m.idSlug}": {
    title: "Panduan Lengkap: ${m.nameId} (2026)",
    subtitle: "Kuasai ${m.nameId} dengan data pasar langsung, pemodelan kuantitatif, dan manajemen risiko terukur.",
    h2: "Cara Menggunakan ${m.nameId} untuk Presisi Maksimal Investasi Bitcoin & Kripto Anda (2026)",
    intro: "Mengambil keputusan finansial di pasar kripto yang berfluktuasi tinggi berdasarkan rumor atau emosi sering kali berujung pada kerugian fatal yang seharusnya dapat dihindari. Alat ${m.nameId} dirancang khusus untuk memberikan transparansi matematis yang mutlak bagi para investor Indonesia, penyimpan jangka panjang, maupun trader aktif. Baik saat Anda merencanakan dana pensiun mandiri maupun mengelola risiko trading leverage yang kompleks, keputusan berbasis data kuantitatif adalah fondasi profitabilitas yang konsisten.",
    formulaTitle: "Metodologi Perhitungan & Pemodelan Kuantitatif",
    formulaText: "1. Parameter Masukan = Harga pasar spot real-time, tingkat volatilitas aset, dan estimasi biaya jaringan\\n2. Pengurangan Biaya Transaksi = Komisi perdagangan exchange (maker/taker fee dan spread eksekusi order)\\n3. Manajemen Risiko & Skala = Alokasi portofolio terukur, horison waktu investasi, dan nilai harapan matematis (expected value)\\n4. Hasil Bersih Akurat = Data numerik objektif untuk memandu eksekusi keputusan finansial Anda",
    exampleTitle: "Studi Kasus & Contoh Simulasi Praktis di Pasar Riil",
    exampleText: "Mari kita tinjau skenario nyata: saat Anda memasukkan parameter ke dalam kalkulator, sistem secara instan memproses bagaimana potongan biaya fee exchange dan spread memengaruhi imbal hasil akhir Anda, menghitung ambang batas break-even yang presisi, dan menyajikan nilai keuntungan bersih yang sesungguhnya. Ini mengeliminasi ilusi keuntungan kotor dan memastikan Anda selalu mengetahui rasio risiko terhadap keuntungan (risk-to-reward) sebelum menempatkan dana riil.",
    traderPerspectiveTitle: "Perspektif Trader Profesional: Disiplin, Pelestarian Modal & Kontrol Risiko",
    traderPerspectiveText: "Dari pengalaman lebih dari 14 tahun di bidang rekayasa perangkat lunak dan trading aktif di pasar kripto global, satu prinsip terpenting yang tidak pernah berubah adalah: Disiplin angka selalu mengalahkan sentimen sesaat. Tidak ada alat yang dapat meramal pergerakan pasar dengan kepastian 100%, tetapi model kalkulasi yang disiplin mencegah Anda melakukan kesalahan fatal seperti overleveraging atau panic buying. Batasi risiko maksimal 1-2% dari total modal per transaksi dan selalu gunakan data yang dapat diverifikasi secara objektif.",
    limitationsTitle: "Batasan Teknis & Panduan Penggunaan yang Bertanggung Jawab",
    limitationsText: "Alat ini beroperasi menggunakan formula matematika keuangan baku dan data pasar langsung dari bursa kripto terkemuka. Namun demikian, selama periode lonjakan volatilitas ekstrem, pasar dapat mengalami slippage harga, pelebaran spread order book, atau kenaikan biaya gas/mempool jaringan yang mendadak. Gunakan hasil kalkulasi ini sebagai panduan analitis yang objektif, bukan sebagai jaminan kepastian keuntungan."
  },
`;
}
contentIdTs += "};\n";
fs.writeFileSync("src/lib/tool-content-id.ts", contentIdTs, "utf-8");

// 3. tool-faq-id.ts
let faqIdTs = `export interface FAQItemId {
  q: string;
  a: string;
}

export function buildFAQSchemaId(slug: string) {
  const faqs = TOOL_FAQ_ID[slug];
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export const TOOL_FAQ_ID: Record<string, FAQItemId[]> = {
`;

for (const m of SLUG_MAP) {
  faqIdTs += `  "${m.idSlug}": [
    {
      q: "Bagaimana cara kerja alat ${m.nameId}?",
      a: "${m.nameId} menggunakan algoritma matematika keuangan yang terbukti dipadukan dengan pembaruan harga pasar langsung. Alat ini memperhitungkan komponen biaya transaksi, spread, dan parameter risiko untuk memberikan hasil bersih yang akurat."
    },
    {
      q: "Apakah hasil perhitungan ini merupakan saran keuangan resmi?",
      a: "Bukan. Seluruh alat, panduan, dan simulasi di BTCCO disajikan murni untuk tujuan edukasi dan analisis informasi. Pasar aset kripto memiliki risiko volatilitas tinggi. Selalu lakukan riset mendalam mandiri (DYOR) sebelum mengambil keputusan investasi."
    },
    {
      q: "Apakah data transaksi atau nilai portofolio saya disimpan di server?",
      a: "Tidak. Seluruh proses komputasi berlangsung 100% secara lokal di browser web perangkat Anda (Client-Side). Tidak ada angka, saldo dompet, atau informasi transaksi yang dikirimkan atau disimpan ke server kami."
    },
    {
      q: "Seberapa sering kurs harga dan data pasar diperbarui?",
      a: "Data harga spot Bitcoin dan mata uang kripto lainnya diambil melalui integrasi API publik terverifikasi dan diperbarui secara otomatis secara berkala setiap menit demi menjaga keakuratan kalkulasi."
    }
  ],
`;
}
faqIdTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-id.ts", faqIdTs, "utf-8");

console.log("Successfully created Indonesian SEO, Content, and FAQ registries!");

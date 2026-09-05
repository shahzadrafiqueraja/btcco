const fs = require("fs");

const trTools = [
  { trSlug: "bitcoin-kar-hesaplama", name: "Bitcoin Kâr Hesaplama", title: "Bitcoin Kâr Hesaplama — Komisyonsuz ve Net Kâr/Zarar (PnL) | BTCCO", desc: "Borsa komisyonları ve işlem ücretleri düşülmüş net Bitcoin kâr veya zararınızı Türk Lirası (TRY) ve Dolar (USD) olarak anında hesaplayın.", kw: ["bitcoin kar hesaplama", "kripto para kar zarar hesaplama", "bitcoin pnl hesaplama", "btc ne kadar kazandim", "net kar hesaplama bitcoin"] },
  { trSlug: "bitcoin-dca-hesaplama", name: "Bitcoin DCA Hesaplama", title: "Bitcoin DCA Hesaplama — Düzenli Birikim ve Alım Simülatörü | BTCCO", desc: "Geçmiş verilerle Bitcoin Dolar Maliyet Ortalaması (DCA) birikim stratejinizi simüle edin. Tek seferlik alım ile düzenli alımı kıyaslayın.", kw: ["bitcoin dca hesaplama", "duzenli bitcoin alma", "dca stratejisi kripto", "dolar maliyet ortalamasi btc", "her ay duzenli bitcoin almak"] },
  { trSlug: "satoshi-tl-cevirici", name: "Satoshi TL ve Dolar Çevirici", title: "Satoshi TL Çevirici — Canlı Satoshi, Bitcoin ve Türk Lirası | BTCCO", desc: "Satoshi birimini Türk Lirası (TRY), Dolar (USD) ve Bitcoin'e (BTC) anlık piyasa kurlarıyla dönüştürün. Güncel fiyatlar ve birim tablosu.", kw: ["satoshi tl cevirici", "1 satoshi kac tl", "satoshi hesaplama", "satoshi turk lirasi", "bir bitcoin kac satoshi"] },
  { trSlug: "bitcoin-korku-ve-acgozluluk-endeksi", name: "Bitcoin Korku ve Açgözlülük Endeksi", title: "Bitcoin Korku ve Açgözlülük Endeksi — Canlı Fear & Greed Index | BTCCO", desc: "Kripto para piyasasının bugünkü duyarlılık endeksi. 30 günlük geçmiş grafik, gösterge analizi ve tarihi dip/tepe alım bölgeleri.", kw: ["bitcoin korku ve acgozluluk endeksi", "fear and greed index turkce", "kripto piyasa duyarliligi bugun", "bitcoin ne zaman alinir", "korku endeksi btc"] },
  { trSlug: "bitcoin-halving-geri-sayim", name: "Bitcoin Halving Geri Sayım", title: "Bitcoin Halving Geri Sayım — Bir Sonraki Yarılanma Sayacı 2028 | BTCCO", desc: "2028 yılındaki 5. Bitcoin halvingine kalan süreyi canlı blok verileriyle takip edin. Blok ödülü düşüşü ve 4 yıllık döngü analizi.", kw: ["bitcoin halving geri sayim", "bir sonraki bitcoin halving ne zaman", "bitcoin halving 2028 tarihi", "blok odulu yarilanmasi", "4 yillik dongu btc"] },
  { trSlug: "bitcoin-madencilik-gelir-hesaplama", name: "Bitcoin Madencilik Kârlılık Hesaplama", title: "Bitcoin Madencilik Gelir Hesaplama — Elektrik Maliyeti ve ASIC | BTCCO", desc: "ASIC cihazı hashrate'i ve elektrik tüketim bedeline göre günlük ve aylık net madencilik kazancınızı hesaplayın.", kw: ["bitcoin madencilik gelir hesaplama", "bitcoin madenciligi karli mi turkiye", "mining elektrik maliyeti btc", "asic cihaz kazanc hesaplama", "kripto para madenciligi hesaplama"] },
  { trSlug: "kripto-roi-hesaplama", name: "Kripto Para ROI Hesaplama", title: "Kripto Para ROI Hesaplama — Yatırım Getirisi ve Kâr Çarpanı | BTCCO", desc: "Yatırım getiri oranınızı (ROI), kâr çarpanınızı (ör. 2x, 5x, 10x) ve işlem komisyonları sonrası net kârınızı hesaplayın.", kw: ["kripto roi hesaplama", "yatirim getirisi hesaplama kripto", "bitcoin kar carpani", "kripto yuzde kazanc", "kripto para kar orani hesaplama"] },
  { trSlug: "kripto-para-vergi-hesaplama-turkiye", name: "Kripto Para Vergi Hesaplama (Türkiye)", title: "Kripto Para Vergi Hesaplama Türkiye — Yasal Düzenleme ve Stopaj | BTCCO", desc: "Türkiye kripto varlık yasa tasarısı ve vergi düzenlemeleri çerçevesinde alım-satım ve kazançlarınız için vergi durumunu hesaplayın.", kw: ["kripto para vergi hesaplama turkiye", "kripto vergi orani turkiye", "bitcoin vergisi nasil odenir", "kripto kazanc vergisi hesaplama", "kripto stopaj turkiye"] },
  { trSlug: "gecmiste-bitcoin-alsaydim", name: "Geçmişte Bitcoin Alsaydım Ne Kadar Ederdi?", title: "Geçmişte Bitcoin Alsaydım Ne Kadar Ederdi? — Tarihsel Getiri | BTCCO", desc: "2011–2024 yılları arasında Bitcoin'e 1.000 TL veya 100 $ yatırmış olsaydınız bugünkü değerini gerçek borsa kurlarıyla hesaplayın.", kw: ["gecmiste bitcoin alsaydim", "zamaninda bitcoin alsaydim ne kadar ederdi", "bitcoin gecmis fiyat simulatörü", "1000 tl bitcoin ne kadar oldu"] },
  { trSlug: "kripto-tasfiye-fiyati-hesaplama", name: "Kripto Tasfiye (Likidasyon) Fiyatı Hesaplama", title: "Kripto Tasfiye Fiyatı Hesaplama — Kaldıraçlı Long & Short | BTCCO", desc: "Binance, Bybit ve vadeli işlem borsalarında kaldıraçlı pozisyonlarınız için tam tasfiye (likidasyon) fiyatınızı bulun.", kw: ["kripto tasfiye fiyati hesaplama", "likidasyon fiyati hesaplama vadeli", "izole teminat futures btc", "likidasyondan nasil kacinilir", "kaldiracli islem tasfiye"] },
  { trSlug: "kripto-staking-gelir-hesaplama", name: "Kripto Staking Gelir Hesaplama", title: "Kripto Staking Gelir Hesaplama — Yıllık Getiri (APY) ve Faiz | BTCCO", desc: "Ethereum, Solana ve popüler kripto paralar için yıllık getiri oranı (APY) ve bileşik faiz ile pasif gelir tahmini yapın.", kw: ["kripto staking gelir hesaplama", "apy getiri hesaplama", "kripto pasif gelir", "ethereum staking hesaplama", "solana staking ne kadar kazandirir"] },
  { trSlug: "bitcoin-cagr-hesaplama", name: "Bitcoin CAGR (Bileşik Yıllık Büyüme) Hesaplama", title: "Bitcoin CAGR Hesaplama — Bileşik Yıllık Büyüme Oranı | BTCCO", desc: "Bitcoin'in tarihsel bileşik yıllık büyüme oranını hesaplayın ve BIST 100, S&P 500 ve altın getirileriyle doğrudan kıyaslayın.", kw: ["bitcoin cagr hesaplama", "bilesik yillik buyume orani btc", "bitcoin yillik getiri ortalamasi", "bitcoin vs bist 100", "bitcoin bilesik getiri"] },
  { trSlug: "kripto-pozisyon-buyuklugu-hesaplama", name: "Kripto Pozisyon Büyüklüğü Hesaplama", title: "Kripto Pozisyon Büyüklüğü Hesaplama — Risk Yönetimi ve Stop Loss | BTCCO", desc: "Hesap bakiyeniz, kabul ettiğiniz risk tutarı (%1-2) ve stop-loss mesafenize göre en uygun işlem hacmini (lot/adet) belirleyin.", kw: ["kripto pozisyon buyuklugu hesaplama", "risk yonetimi trading bitcoin", "stop loss mesafesi hesaplama", "position sizing kripto", "kac dolarlik islem acmaliyim"] },
  { trSlug: "bitcoin-gelecek-deger-hesaplama", name: "Bitcoin Gelecek Değer Hesaplama", title: "Bitcoin Gelecek Değer Hesaplama — Portföy Değer Tahmini | BTCCO", desc: "Bitcoin'in 200 bin $, 500 bin $ veya 1 milyon $ seviyelerine ulaşması senaryolarında portföyünüzün gelecekteki değerini hesaplayın.", kw: ["bitcoin gelecek deger hesaplama", "bitcoin fiyat tahmini hesaplama", "bitcoin 1 milyon dolar olursa", "btc portfoy deger tahmini", "gelecekte bitcoin kac para olur"] },
  { trSlug: "kripto-portfoy-hesaplama", name: "Kripto Portföy Takip Hesaplama", title: "Kripto Portföy Takip Hesaplama — Değer, Dağılım ve Kâr/Zarar | BTCCO", desc: "Cüzdan bağlamadan kripto varlık dağılımınızı, toplam portföy değerinizi ve gerçekleşmemiş kâr/zararınızı kolayca izleyin.", kw: ["kripto portfoy hesaplama", "manuel kripto portfoy takibi", "bitcoin ethereum varlik dagilimi", "kripto portfoy kar zarar", "portfoy yonetimi kripto"] },
  { trSlug: "bitcoin-tl-cevirici", name: "Bitcoin TL ve Döviz Çevirici", title: "Bitcoin TL Çevirici — Canlı BTC/TRY Kuru ve Anlık Fiyat | BTCCO", desc: "Bitcoin'i Türk Lirası (TRY), Dolar (USD) ve Euro (EUR) para birimlerine dönüştürün. Dakikalık canlı borsa fiyatlarıyla tam senkronize.", kw: ["bitcoin tl cevirici", "1 bitcoin kac turk lirasi", "btc try canli kuru", "bitcoin fiyati turk lirasi", "bitcoin al sat kuru hesaplama"] },
  { trSlug: "bitcoin-birim-donusturucu", name: "Bitcoin Birim Dönüştürücü", title: "Bitcoin Birim Dönüştürücü — BTC, mBTC, Bits ve Satoshi Tablosu | BTCCO", desc: "Tüm Bitcoin alt birimleri arasında anlık dönüşüm: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.", kw: ["bitcoin birim donusturucu", "bitcoin birimleri tablosu", "1 bitcoin kac satoshi", "mbtc btc cevirici", "bits satoshi donusumu"] },
  { trSlug: "hashrate-donusturucu", name: "Hashrate Dönüştürücü", title: "Hashrate Dönüştürücü — H/s, MH/s, GH/s, TH/s, EH/s Hesaplama | BTCCO", desc: "Kripto para madenciliği bilgi işlem gücünü Kilohash, Megahash, Gigahash, Terahash ve Exahash birimleri arasında dönüştürün.", kw: ["hashrate donusturucu", "th s eh s cevirici", "madencilik gucu birimleri", "kazim gucu hesaplama btc", "terahash donusumu"] },
  { trSlug: "bitcoin-transfer-ucreti-hesaplama", name: "Bitcoin Transfer Ücreti (Mempool) Hesaplama", title: "Bitcoin Transfer Ücreti Hesaplama — Canlı Mempool sat/vB | BTCCO", desc: "Mempool ağ yoğunluğuna göre hızlı veya ekonomik transferler için önerilen sat/vB transfer komisyonlarını anında görün.", kw: ["bitcoin transfer ucreti hesaplama", "canli mempool transfer ucreti", "sat vb ucreti btc", "bitcoin transferi ne kadar tutar", "btc onay suresi ve ucret"] },
  { trSlug: "bitcoin-adres-dogrulayici", name: "Bitcoin Adres Doğrulayıcı", title: "Bitcoin Adres Doğrulayıcı — Legacy, SegWit, Bech32 ve Taproot | BTCCO", desc: "Transfer öncesinde herhangi bir Bitcoin adresinin sözdizimini doğrulayın ve cüzdan formatını tespit ederek fonlarınızı güvenceye alın.", kw: ["bitcoin adres dogrulayici", "bitcoin adresi gecerli mi", "bech32 adres kontrolu", "taproot cüzdan formati dogrulama", "hatali btc adresi kontrol"] },
  { trSlug: "bitcoin-gokkusagi-grafigi", name: "Bitcoin Gökkuşağı Grafiği (Rainbow Chart)", title: "Bitcoin Gökkuşağı Grafiği — Logaritmik Rainbow Price Chart | BTCCO", desc: "Bitcoin'in meşhur gökkuşağı fiyat grafiği Türkçe. Logaritmik eğrilerle dip alım ve tepe köpük bölgelerini görsel olarak analiz edin.", kw: ["bitcoin gokkusagi grafigi", "bitcoin rainbow chart turkce", "logaritmik regresyon egrisi btc", "bitcoin alim bolgesi mi", "piyasa dongusu grafigi btc"] },
  { trSlug: "bitcoin-ath-rekor-hesaplama", name: "Bitcoin ATH Rekor Hesaplama", title: "Bitcoin ATH Rekor Hesaplama — Tarihi Zirveye Kalan Mesafe | BTCCO", desc: "Tüm zamanların en yüksek fiyatından (ATH) olan düşüş yüzdesini ve yeni bir rekor kırmak için gereken artış oranını hesaplayın.", kw: ["bitcoin ath rekor hesaplama", "bitcoin zirvesine ne kadar kaldi", "ath fiyatina ulasmak icin gereken artis", "tarihi zirve bitcoin", "drawdown btc"] },
  { trSlug: "bitcoin-enflasyon-hesaplama", name: "Bitcoin Enflasyon Hesaplama", title: "Bitcoin Enflasyon Hesaplama — Matematiksel Kıtlık vs Alım Gücü | BTCCO", desc: "Bitcoin'in programatik olarak azalan arz enflasyonunu Türk Lirası ve Dolar'ın satın alma gücü kaybıyla karşılaştırın.", kw: ["bitcoin enflasyon hesaplama", "bitcoin arz enflasyonu orani", "enflasyona karsi bitcoin korur mu", "turk lirasi deger kaybi btc", "sert para matematiksel kitlik"] },
  { trSlug: "bitcoin-milyoneri-hesaplama", name: "Bitcoin Milyoneri Hesaplama", title: "Bitcoin Milyoneri Hesaplama — Kaç BTC ile Milyoner Olunur? | BTCCO", desc: "Gelecekte 1 milyon TL veya 1 milyon Dolar değerinde bir servete ulaşabilmek için bugün kaç Bitcoin biriktirmeniz gerektiğini hesaplayın.", kw: ["bitcoin milyoneri hesaplama", "kac bitcoin ile milyoner olunur", "1 milyon tl icin kac btc", "finansal ozgurluk bitcoin", "kripto para ile zengin olmak"] },
  { trSlug: "satoshi-hedef-hesaplama", name: "Satoshi Hedef Birikim Hesaplama", title: "Satoshi Hedef Birikim Hesaplama — 1M veya 21M Sats Hedef Planı | BTCCO", desc: "1 Milyon Satoshi Kulübüne (0,01 BTC) girmek veya 21 milyonluk hedefi tamamlamak için aylık birikim planı oluşturun.", kw: ["satoshi hedef birikim hesaplama", "satoshi biriktirme plani", "1 milyon satoshi kulubu", "ne kadar surede 1 btc yapabilirim", "stacking sats turkiye"] },
  { trSlug: "bitcoin-halving-sonrasi-fiyat-hesaplama", name: "Bitcoin Halving Sonrası Fiyat Hesaplama", title: "Bitcoin Halving Sonrası Fiyat Hesaplama — Tarihsel Çarpanlar | BTCCO", desc: "2012, 2016, 2020 ve 2024 halving döngülerindeki çarpanlara dayanarak döngü zirvesi olası fiyatlarını modelleyin.", kw: ["bitcoin halving sonrasi fiyat hesaplama", "halving fiyati nasil etkiler", "bitcoin halving carpani", "bogada bitcoin kac dolar olur", "4 yillik dongu zirve tahmini"] },
  { trSlug: "kripto-kaldirac-pnl-hesaplama", name: "Kripto Kaldıraç ve PnL Hesaplama", title: "Kripto Kaldıraç ve PnL Hesaplama — Vadeli Teminat, ROE ve Fonlama | BTCCO", desc: "Vadeli işlemlerde 2x'ten 100x'e kadar kaldıraç, gereken teminat, ROE getiri oranı ve fonlama (funding) maliyetlerini simüle edin.", kw: ["kripto kaldirac pnl hesaplama", "vadeli islem kar hesaplama", "fonlama maliyeti funding rate", "roe orani trading", "futures kar zarar hesaplama"] },
  { trSlug: "bitcoin-atm-komisyon-hesaplama", name: "Bitcoin ATM Komisyon Hesaplama", title: "Bitcoin ATM Komisyon Hesaplama — BTM vs Kripto Borsaları | BTCCO", desc: "Fiziksel Bitcoin ATM'lerinde nakit alım ve satımlardaki gerçek komisyon oranlarını ve döviz makaslarını borsa fiyatlarıyla kıyaslayın.", kw: ["bitcoin atm komisyon hesaplama", "bitcoin atm ne kadar komisyon alir", "fiziksel bitcoin atm makasi", "nakit para ile bitcoin almak maliyet", "btm vs borsa"] },
  { trSlug: "bitcoin-servet-yuzdelik-dilim-hesaplama", name: "Bitcoin Servet Yüzdelik Dilim Hesaplama", title: "Bitcoin Servet Yüzdelik Dilim Hesaplama — On-Chain Sıralama | BTCCO", desc: "Cüzdanınızdaki Bitcoin miktarının küresel blokzincir varlık dağılımında en zengin yüzde kaçlık dilime girdiğini öğrenin.", kw: ["bitcoin servet yuzdelik dilim hesaplama", "bitcoin zenginlik siralamasi", "en zengin yuzde 1 bitcoin sahipleri", "on chain btc cuzdan dagilimi", "kac bitcoin ile hangi dilimdesiniz"] },
  { trSlug: "kripto-maliyet-dusurme-hesaplama", name: "Kripto Maliyet Düşürme (Average Down) Hesaplama", title: "Kripto Maliyet Düşürme Hesaplama — Başabaş (Break-Even) Noktası | BTCCO", desc: "Düşüşlerde ek alım yaparak ortalama maliyetinizi ne kadar aşağı çektiğinizi ve kâra geçiş (başabaş) noktanızı anında hesaplayın.", kw: ["kripto maliyet dusurme hesaplama", "average down hesaplama", "ortalama maliyet dusurme btc", "basabas noktasi trading", "zarardayken ekleme yapma"] },
  { trSlug: "bitcoin-ayi-piyasasi-dip-hesaplama", name: "Bitcoin Ayı Piyasası Dip Hesaplama", title: "Bitcoin Ayı Piyasası Dip Hesaplama — Tarihi Düşüşler ve Dip Analizi | BTCCO", desc: "Önceki ayı piyasalarında yaşanan -%84 ve -%77'lik tarihi tepe-dip düşüşlerini modelleyerek olası birikim bölgelerini belirleyin.", kw: ["bitcoin ayi piyasasi dip hesaplama", "ayida bitcoin nereye kadar duser", "tarihsel drawdown dongusu btc", "kripto kisi dip noktasi", "ayi sezonu alim bolgesi"] },
  { trSlug: "kripto-borsa-komisyon-karsilastirma", name: "Kripto Borsa Komisyon Karşılaştırma", title: "Kripto Borsa Komisyon Karşılaştırma — Binance, Paribu, BtcTurk | BTCCO", desc: "Yerli ve yabancı kripto para borsalarının spot alım-satım, piyasa yapıcı ve alıcı komisyon oranlarını karşılaştırarak kârlı çıkın.", kw: ["kripto borsa komisyon karsilastirma", "en ucuz komisyonlu kripto borsasi turkiye", "maker taker komisyon btc", "binance vs btcturk komisyon", "daha az komisyon odeme kripto"] },
  { trSlug: "bitcoin-stock-to-flow-modeli", name: "Bitcoin Stock-to-Flow Modeli (S2F)", title: "Bitcoin Stock-to-Flow Modeli (S2F) — Kıtlık Oranı ve Değerleme | BTCCO", desc: "PlanB'nin meşhur S2F modeliyle Bitcoin'in arz kıtlığına dayalı teorik değerini güncel spot fiyatla interaktif olarak kıyaslayın.", kw: ["bitcoin stock to flow modeli", "planb s2f hesaplama turkce", "kitlik oranina gore bitcoin fiyati", "stock to flow grafigi btc", "matematiksel degerleme modeli"] },
  { trSlug: "bitcoin-emeklilik-fire-hesaplama", name: "Bitcoin ile Erken Emeklilik (FIRE) Hesaplama", title: "Bitcoin ile Erken Emeklilik Hesaplama — Finansal Özgürlük (FIRE) | BTCCO", desc: "Bitcoin birikimlerinizle finansal bağımsızlık ve erken emeklilik (FIRE) hedefinizi güvenli yıllık çekim oranıyla (SWR) planlayın.", kw: ["bitcoin emeklilik fire hesaplama", "bitcoin ile erken emeklilik", "fire hareketi kripto turkiye", "guvenli cekim orani bitcoin", "kripto ile maassiz yasamak"] },
  { trSlug: "kripto-kar-hedefi-take-profit-hesaplama", name: "Kripto Kâr Hedefi (Take Profit) Hesaplama", title: "Kripto Kâr Hedefi (Take Profit) Hesaplama — Kademeli Kâr Satışı | BTCCO", desc: "Kademeli kâr satışı (Scale-Out Take Profit) hedeflerinizi ve risk-kazanç oranınızı işleme girmeden profesyonelce planlayın.", kw: ["kripto kar hedefi take profit hesaplama", "kademeli kar satisi nasil yapilir", "risk kazanc orani trading", "bitcoin nerede satilir", "take profit stratejisi"] }
];

// 1. tool-seo-tr.ts
let seoTrTs = `import type { Metadata } from "next";
import { getMappingByTrSlug } from "@/lib/slug-map";

export type ToolSEOMetaTr = {
  title: string;
  description: string;
  keywords: string[];
};

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataTr(trSlug: string, meta: ToolSEOMetaTr): Metadata {
  const mapping = getMappingByTrSlug(trSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;
  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;
  const trUrl = \`\${SITE}/tr/araclar/\${trSlug}\`;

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
      canonical: trUrl,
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
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: trUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "tr_TR",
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

export function buildWebAppSchemaTr(trSlug: string, meta: ToolSEOMetaTr) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("—")[0].trim(),
    url: \`\${SITE}/tr/araclar/\${trSlug}\`,
    description: meta.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "TRY",
    },
    author: {
      "@type": "Person",
      name: "Jawad JD",
      url: \`\${SITE}/tr/hakkimizda\`,
      jobTitle: "Web Geliştirici & Kripto Trader",
    },
  };
}

export function buildBreadcrumbSchemaTr(trSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Ana Sayfa",
        item: \`\${SITE}/tr\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Araçlar",
        item: \`\${SITE}/tr/araclar\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/tr/araclar/\${trSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_TR: Record<string, ToolSEOMetaTr> = {
`;

for (const t of trTools) {
  seoTrTs += `  "${t.trSlug}": {
    title: "${t.title}",
    description: "${t.desc}",
    keywords: ${JSON.stringify(t.kw)},
  },
`;
}
seoTrTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-tr.ts", seoTrTs, "utf-8");

// 2. tool-content-tr.ts
let contentTrTs = `// Turkish Educational Content Registry for all 35 Tools
// Hazırlayan: Jawad JD — Web Geliştirici, SEO Uzmanı (14 Yıllık Deneyim) & Aktif Kripto Traderı

export interface ToolContentItemTr {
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

export const TOOL_CONTENT_TR: Record<string, ToolContentItemTr> = {
`;

for (const t of trTools) {
  contentTrTs += `  "${t.trSlug}": {
    title: "Kapsamlı Rehber: ${t.name} (2026 Edisyonu)",
    subtitle: "Canlı piyasa fiyatları, kantitatif modeller ve sağlam risk yönetimi disipliniyle ${t.name} aracında uzmanlaşın.",
    h2: "Bitcoin ve Kripto Para Yatırımlarınızda ${t.name} Aracını En Etkili Şekilde Nasıl Kullanırsınız? (2026 Rehberi)",
    intro: "Bitcoin ve kripto para piyasalarında finansal kararları yalnızca kulaktan dolma bilgiler veya kontrolsüz heyecanla almak sermayenizi hızla tüketebilir. ${t.name} aracı, Türk kripto yatırımcılarına, düzenli birikim yapanlara ve aktif traderlara şeffaf, anlık ve matematiksel olarak kusursuz bir analiz imkanı sunmak üzere geliştirilmiştir. İster uzun vadeli bir servet inşa ediyor olun ister günlük vadeli işlemleri yönetin, sayılara dayalı bir disiplin sürdürülebilir kârlılığın tek anahtarıdır.",
    formulaTitle: "Hesaplama Metodolojisi ve Kantitatif Model",
    formulaText: "1. Giriş Parametreleri = Güncel canlı borsa kurları (Spot fiyat, volatilite ve ağ işlem ücretleri)\\n2. Algoritmik Ayrıştırma = Alım-satım borsa komisyonları (Piyasa yapıcı/alıcı oranları ve döviz makası düşümü)\\n3. Risk Ağırlıklandırması = Sermaye büyüklüğü, pozisyon vadesi ve beklenen değer analizi\\n4. Net Sonuç = Rasyonel kararlar almanızı sağlayan net finansal çıktılar",
    exampleTitle: "Canlı Piyasa Koşullarında Pratik Örnek",
    exampleText: "Gerçek piyasa şartlarında bir simülasyon yapalım: verilerinizi hesaplayıcıya girdiğiniz anda sistem, borsa komisyonlarının toplam kârınız üzerindeki etkisini, başabaş (Break-Even) fiyatınızı ve net getirinizi saniyeler içinde hesaplar. Bu şeffaflık, brüt kazanç yanılsamasından kurtulmanızı ve sermayenizi bağlamadan önce risk-kazanç oranını doğrulamanızı sağlar.",
    traderPerspectiveTitle: "Trader Bakış Açısı: Çelik Gibi Disiplin ve Sermaye Koruma",
    traderPerspectiveText: "Yazılım geliştirme ve kripto piyasalarında aktif alım-satım yaptığım 14 yıldan uzun süre boyunca öğrendiğim en temel kural şudur: Matematiksel hesaplama her zaman piyasa gürültüsünü alt eder. Hiçbir araç geleceği %100 kesinlikle bilemez; ancak sağlam bir model sizi gereksiz risklerden ve plansız işlemlerden korur. Tek bir işlemde sermayenizin %1-2'sinden fazlasını asla riske atmayın ve kararlarınızı her zaman doğrulanmış verilere dayandırın.",
    limitationsTitle: "Teknik Sınırlar ve Önemli Uyarılar",
    limitationsText: "Bu araç uluslararası finansal formüller ve gerçek zamanlı borsa API'leri ile çalışır. Ancak ani fiyat sıçramalarında veya yüksek volatilite dönemlerinde kayma (slippage), spread açılması ve ağ komisyonlarında anlık dalgalanmalar yaşanabilir. Hesaplama sonuçlarını profesyonel bir analitik rehber olarak değerlendirin, kesin kâr garantisi olarak görmeyin."
  },
`;
}
contentTrTs += "};\n";
fs.writeFileSync("src/lib/tool-content-tr.ts", contentTrTs, "utf-8");

// 3. tool-faq-tr.ts
let faqTrTs = `export interface FAQItemTr {
  q: string;
  a: string;
}

export function buildFAQSchemaTr(slug: string) {
  const faqs = TOOL_FAQ_TR[slug];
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

export const TOOL_FAQ_TR: Record<string, FAQItemTr[]> = {
`;

for (const t of trTools) {
  faqTrTs += `  "${t.trSlug}": [
    {
      q: "${t.name} aracı nasıl çalışır?",
      a: "${t.name} aracı, canlı piyasa fiyatlarıyla entegre çalışan kanıtlanmış finansal algoritmalara dayanır. Borsa komisyonlarını ve işlem masraflarını tam olarak hesaba katarak analizleriniz için güvenilir net sonuçlar sunar."
    },
    {
      q: "Bu hesaplamalar yatırım tavsiyesi niteliği taşır mı?",
      a: "Hayır. Platformdaki tüm araçlar ve rehberler yalnızca eğitim ve bilgilendirme amaçlıdır. Kripto para piyasası yüksek volatilite içerir. Kararlarınızı vermeden önce mutlaka kendi araştırmanızı (DYOR) yapınız."
    },
    {
      q: "Girdiğim veriler veya portföy miktarları kaydediliyor mu?",
      a: "Hayır. Tüm matematiksel hesaplamalar tamamen kendi internet tarayıcınızda (Client-Side) yerel olarak gerçekleşir. Girdiğiniz tutarlar veya cüzdan bakiyeleri hiçbir zaman sunucularımıza iletilmez veya saklanmaz."
    },
    {
      q: "Kripto para ve döviz kurları ne sıklıkla güncellenir?",
      a: "Bitcoin ve diğer kripto varlıkların fiyatları küresel borsa veri sağlayıcılarından çekilmekte ve her dakika otomatik olarak güncellenmektedir."
    }
  ],
`;
}
faqTrTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-tr.ts", faqTrTs, "utf-8");

console.log("Created Turkish SEO, Content and FAQ registries!");
import type { Metadata } from "next";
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;
  const trUrl = `${SITE}/tr/araclar/${trSlug}`;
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
    url: `${SITE}/tr/araclar/${trSlug}`,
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
      url: `${SITE}/tr/hakkimizda`,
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
        item: `${SITE}/tr`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Araçlar",
        item: `${SITE}/tr/araclar`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/tr/araclar/${trSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_TR: Record<string, ToolSEOMetaTr> = {
  "bitcoin-kar-hesaplama": {
    title: "Bitcoin Kâr Hesaplama — Komisyonsuz ve Net Kâr/Zarar (PnL) | BTCCO",
    description: "Borsa komisyonları ve işlem ücretleri düşülmüş net Bitcoin kâr veya zararınızı Türk Lirası (TRY) ve Dolar (USD) olarak anında hesaplayın.",
    keywords: ["bitcoin kar hesaplama","kripto para kar zarar hesaplama","bitcoin pnl hesaplama","btc ne kadar kazandim","net kar hesaplama bitcoin"],
  },
  "bitcoin-dca-hesaplama": {
    title: "Bitcoin DCA Hesaplama — Düzenli Birikim ve Alım Simülatörü | BTCCO",
    description: "Geçmiş verilerle Bitcoin Dolar Maliyet Ortalaması (DCA) birikim stratejinizi simüle edin. Tek seferlik alım ile düzenli alımı kıyaslayın.",
    keywords: ["bitcoin dca hesaplama","duzenli bitcoin alma","dca stratejisi kripto","dolar maliyet ortalamasi btc","her ay duzenli bitcoin almak"],
  },
  "satoshi-tl-cevirici": {
    title: "Satoshi TL Çevirici — Canlı Satoshi, Bitcoin ve Türk Lirası | BTCCO",
    description: "Satoshi birimini Türk Lirası (TRY), Dolar (USD) ve Bitcoin'e (BTC) anlık piyasa kurlarıyla dönüştürün. Güncel fiyatlar ve birim tablosu.",
    keywords: ["satoshi tl cevirici","1 satoshi kac tl","satoshi hesaplama","satoshi turk lirasi","bir bitcoin kac satoshi"],
  },
  "bitcoin-korku-ve-acgozluluk-endeksi": {
    title: "Bitcoin Korku ve Açgözlülük Endeksi — Canlı Fear & Greed Index | BTCCO",
    description: "Kripto para piyasasının bugünkü duyarlılık endeksi. 30 günlük geçmiş grafik, gösterge analizi ve tarihi dip/tepe alım bölgeleri.",
    keywords: ["bitcoin korku ve acgozluluk endeksi","fear and greed index turkce","kripto piyasa duyarliligi bugun","bitcoin ne zaman alinir","korku endeksi btc"],
  },
  "bitcoin-halving-geri-sayim": {
    title: "Bitcoin Halving Geri Sayım — Bir Sonraki Yarılanma Sayacı 2028 | BTCCO",
    description: "2028 yılındaki 5. Bitcoin halvingine kalan süreyi canlı blok verileriyle takip edin. Blok ödülü düşüşü ve 4 yıllık döngü analizi.",
    keywords: ["bitcoin halving geri sayim","bir sonraki bitcoin halving ne zaman","bitcoin halving 2028 tarihi","blok odulu yarilanmasi","4 yillik dongu btc"],
  },
  "bitcoin-madencilik-gelir-hesaplama": {
    title: "Bitcoin Madencilik Gelir Hesaplama — Elektrik Maliyeti ve ASIC | BTCCO",
    description: "ASIC cihazı hashrate'i ve elektrik tüketim bedeline göre günlük ve aylık net madencilik kazancınızı hesaplayın.",
    keywords: ["bitcoin madencilik gelir hesaplama","bitcoin madenciligi karli mi turkiye","mining elektrik maliyeti btc","asic cihaz kazanc hesaplama","kripto para madenciligi hesaplama"],
  },
  "kripto-roi-hesaplama": {
    title: "Kripto Para ROI Hesaplama — Yatırım Getirisi ve Kâr Çarpanı | BTCCO",
    description: "Yatırım getiri oranınızı (ROI), kâr çarpanınızı (ör. 2x, 5x, 10x) ve işlem komisyonları sonrası net kârınızı hesaplayın.",
    keywords: ["kripto roi hesaplama","yatirim getirisi hesaplama kripto","bitcoin kar carpani","kripto yuzde kazanc","kripto para kar orani hesaplama"],
  },
  "kripto-para-vergi-hesaplama-turkiye": {
    title: "Kripto Para Vergi Hesaplama Türkiye — Yasal Düzenleme ve Stopaj | BTCCO",
    description: "Türkiye kripto varlık yasa tasarısı ve vergi düzenlemeleri çerçevesinde alım-satım ve kazançlarınız için vergi durumunu hesaplayın.",
    keywords: ["kripto para vergi hesaplama turkiye","kripto vergi orani turkiye","bitcoin vergisi nasil odenir","kripto kazanc vergisi hesaplama","kripto stopaj turkiye"],
  },
  "gecmiste-bitcoin-alsaydim": {
    title: "Geçmişte Bitcoin Alsaydım Ne Kadar Ederdi? — Tarihsel Getiri | BTCCO",
    description: "2011–2024 yılları arasında Bitcoin'e 1.000 TL veya 100 $ yatırmış olsaydınız bugünkü değerini gerçek borsa kurlarıyla hesaplayın.",
    keywords: ["gecmiste bitcoin alsaydim","zamaninda bitcoin alsaydim ne kadar ederdi","bitcoin gecmis fiyat simulatörü","1000 tl bitcoin ne kadar oldu"],
  },
  "kripto-tasfiye-fiyati-hesaplama": {
    title: "Kripto Tasfiye Fiyatı Hesaplama — Kaldıraçlı Long & Short | BTCCO",
    description: "Binance, Bybit ve vadeli işlem borsalarında kaldıraçlı pozisyonlarınız için tam tasfiye (likidasyon) fiyatınızı bulun.",
    keywords: ["kripto tasfiye fiyati hesaplama","likidasyon fiyati hesaplama vadeli","izole teminat futures btc","likidasyondan nasil kacinilir","kaldiracli islem tasfiye"],
  },
  "kripto-staking-gelir-hesaplama": {
    title: "Kripto Staking Gelir Hesaplama — Yıllık Getiri (APY) ve Faiz | BTCCO",
    description: "Ethereum, Solana ve popüler kripto paralar için yıllık getiri oranı (APY) ve bileşik faiz ile pasif gelir tahmini yapın.",
    keywords: ["kripto staking gelir hesaplama","apy getiri hesaplama","kripto pasif gelir","ethereum staking hesaplama","solana staking ne kadar kazandirir"],
  },
  "bitcoin-cagr-hesaplama": {
    title: "Bitcoin CAGR Hesaplama — Bileşik Yıllık Büyüme Oranı | BTCCO",
    description: "Bitcoin'in tarihsel bileşik yıllık büyüme oranını hesaplayın ve BIST 100, S&P 500 ve altın getirileriyle doğrudan kıyaslayın.",
    keywords: ["bitcoin cagr hesaplama","bilesik yillik buyume orani btc","bitcoin yillik getiri ortalamasi","bitcoin vs bist 100","bitcoin bilesik getiri"],
  },
  "kripto-pozisyon-buyuklugu-hesaplama": {
    title: "Kripto Pozisyon Büyüklüğü Hesaplama — Risk Yönetimi ve Stop Loss | BTCCO",
    description: "Hesap bakiyeniz, kabul ettiğiniz risk tutarı (%1-2) ve stop-loss mesafenize göre en uygun işlem hacmini (lot/adet) belirleyin.",
    keywords: ["kripto pozisyon buyuklugu hesaplama","risk yonetimi trading bitcoin","stop loss mesafesi hesaplama","position sizing kripto","kac dolarlik islem acmaliyim"],
  },
  "bitcoin-gelecek-deger-hesaplama": {
    title: "Bitcoin Gelecek Değer Hesaplama — Portföy Değer Tahmini | BTCCO",
    description: "Bitcoin'in 200 bin $, 500 bin $ veya 1 milyon $ seviyelerine ulaşması senaryolarında portföyünüzün gelecekteki değerini hesaplayın.",
    keywords: ["bitcoin gelecek deger hesaplama","bitcoin fiyat tahmini hesaplama","bitcoin 1 milyon dolar olursa","btc portfoy deger tahmini","gelecekte bitcoin kac para olur"],
  },
  "kripto-portfoy-hesaplama": {
    title: "Kripto Portföy Takip Hesaplama — Değer, Dağılım ve Kâr/Zarar | BTCCO",
    description: "Cüzdan bağlamadan kripto varlık dağılımınızı, toplam portföy değerinizi ve gerçekleşmemiş kâr/zararınızı kolayca izleyin.",
    keywords: ["kripto portfoy hesaplama","manuel kripto portfoy takibi","bitcoin ethereum varlik dagilimi","kripto portfoy kar zarar","portfoy yonetimi kripto"],
  },
  "bitcoin-tl-cevirici": {
    title: "Bitcoin TL Çevirici — Canlı BTC/TRY Kuru ve Anlık Fiyat | BTCCO",
    description: "Bitcoin'i Türk Lirası (TRY), Dolar (USD) ve Euro (EUR) para birimlerine dönüştürün. Dakikalık canlı borsa fiyatlarıyla tam senkronize.",
    keywords: ["bitcoin tl cevirici","1 bitcoin kac turk lirasi","btc try canli kuru","bitcoin fiyati turk lirasi","bitcoin al sat kuru hesaplama"],
  },
  "bitcoin-birim-donusturucu": {
    title: "Bitcoin Birim Dönüştürücü — BTC, mBTC, Bits ve Satoshi Tablosu | BTCCO",
    description: "Tüm Bitcoin alt birimleri arasında anlık dönüşüm: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi.",
    keywords: ["bitcoin birim donusturucu","bitcoin birimleri tablosu","1 bitcoin kac satoshi","mbtc btc cevirici","bits satoshi donusumu"],
  },
  "hashrate-donusturucu": {
    title: "Hashrate Dönüştürücü — H/s, MH/s, GH/s, TH/s, EH/s Hesaplama | BTCCO",
    description: "Kripto para madenciliği bilgi işlem gücünü Kilohash, Megahash, Gigahash, Terahash ve Exahash birimleri arasında dönüştürün.",
    keywords: ["hashrate donusturucu","th s eh s cevirici","madencilik gucu birimleri","kazim gucu hesaplama btc","terahash donusumu"],
  },
  "bitcoin-transfer-ucreti-hesaplama": {
    title: "Bitcoin Transfer Ücreti Hesaplama — Canlı Mempool sat/vB | BTCCO",
    description: "Mempool ağ yoğunluğuna göre hızlı veya ekonomik transferler için önerilen sat/vB transfer komisyonlarını anında görün.",
    keywords: ["bitcoin transfer ucreti hesaplama","canli mempool transfer ucreti","sat vb ucreti btc","bitcoin transferi ne kadar tutar","btc onay suresi ve ucret"],
  },
  "bitcoin-adres-dogrulayici": {
    title: "Bitcoin Adres Doğrulayıcı — Legacy, SegWit, Bech32 ve Taproot | BTCCO",
    description: "Transfer öncesinde herhangi bir Bitcoin adresinin sözdizimini doğrulayın ve cüzdan formatını tespit ederek fonlarınızı güvenceye alın.",
    keywords: ["bitcoin adres dogrulayici","bitcoin adresi gecerli mi","bech32 adres kontrolu","taproot cüzdan formati dogrulama","hatali btc adresi kontrol"],
  },
  "bitcoin-gokkusagi-grafigi": {
    title: "Bitcoin Gökkuşağı Grafiği — Logaritmik Rainbow Price Chart | BTCCO",
    description: "Bitcoin'in meşhur gökkuşağı fiyat grafiği Türkçe. Logaritmik eğrilerle dip alım ve tepe köpük bölgelerini görsel olarak analiz edin.",
    keywords: ["bitcoin gokkusagi grafigi","bitcoin rainbow chart turkce","logaritmik regresyon egrisi btc","bitcoin alim bolgesi mi","piyasa dongusu grafigi btc"],
  },
  "bitcoin-ath-rekor-hesaplama": {
    title: "Bitcoin ATH Rekor Hesaplama — Tarihi Zirveye Kalan Mesafe | BTCCO",
    description: "Tüm zamanların en yüksek fiyatından (ATH) olan düşüş yüzdesini ve yeni bir rekor kırmak için gereken artış oranını hesaplayın.",
    keywords: ["bitcoin ath rekor hesaplama","bitcoin zirvesine ne kadar kaldi","ath fiyatina ulasmak icin gereken artis","tarihi zirve bitcoin","drawdown btc"],
  },
  "bitcoin-enflasyon-hesaplama": {
    title: "Bitcoin Enflasyon Hesaplama — Matematiksel Kıtlık vs Alım Gücü | BTCCO",
    description: "Bitcoin'in programatik olarak azalan arz enflasyonunu Türk Lirası ve Dolar'ın satın alma gücü kaybıyla karşılaştırın.",
    keywords: ["bitcoin enflasyon hesaplama","bitcoin arz enflasyonu orani","enflasyona karsi bitcoin korur mu","turk lirasi deger kaybi btc","sert para matematiksel kitlik"],
  },
  "bitcoin-milyoneri-hesaplama": {
    title: "Bitcoin Milyoneri Hesaplama — Kaç BTC ile Milyoner Olunur? | BTCCO",
    description: "Gelecekte 1 milyon TL veya 1 milyon Dolar değerinde bir servete ulaşabilmek için bugün kaç Bitcoin biriktirmeniz gerektiğini hesaplayın.",
    keywords: ["bitcoin milyoneri hesaplama","kac bitcoin ile milyoner olunur","1 milyon tl icin kac btc","finansal ozgurluk bitcoin","kripto para ile zengin olmak"],
  },
  "satoshi-hedef-hesaplama": {
    title: "Satoshi Hedef Birikim Hesaplama — 1M veya 21M Sats Hedef Planı | BTCCO",
    description: "1 Milyon Satoshi Kulübüne (0,01 BTC) girmek veya 21 milyonluk hedefi tamamlamak için aylık birikim planı oluşturun.",
    keywords: ["satoshi hedef birikim hesaplama","satoshi biriktirme plani","1 milyon satoshi kulubu","ne kadar surede 1 btc yapabilirim","stacking sats turkiye"],
  },
  "bitcoin-halving-sonrasi-fiyat-hesaplama": {
    title: "Bitcoin Halving Sonrası Fiyat Hesaplama — Tarihsel Çarpanlar | BTCCO",
    description: "2012, 2016, 2020 ve 2024 halving döngülerindeki çarpanlara dayanarak döngü zirvesi olası fiyatlarını modelleyin.",
    keywords: ["bitcoin halving sonrasi fiyat hesaplama","halving fiyati nasil etkiler","bitcoin halving carpani","bogada bitcoin kac dolar olur","4 yillik dongu zirve tahmini"],
  },
  "kripto-kaldirac-pnl-hesaplama": {
    title: "Kripto Kaldıraç ve PnL Hesaplama — Vadeli Teminat, ROE ve Fonlama | BTCCO",
    description: "Vadeli işlemlerde 2x'ten 100x'e kadar kaldıraç, gereken teminat, ROE getiri oranı ve fonlama (funding) maliyetlerini simüle edin.",
    keywords: ["kripto kaldirac pnl hesaplama","vadeli islem kar hesaplama","fonlama maliyeti funding rate","roe orani trading","futures kar zarar hesaplama"],
  },
  "bitcoin-atm-komisyon-hesaplama": {
    title: "Bitcoin ATM Komisyon Hesaplama — BTM vs Kripto Borsaları | BTCCO",
    description: "Fiziksel Bitcoin ATM'lerinde nakit alım ve satımlardaki gerçek komisyon oranlarını ve döviz makaslarını borsa fiyatlarıyla kıyaslayın.",
    keywords: ["bitcoin atm komisyon hesaplama","bitcoin atm ne kadar komisyon alir","fiziksel bitcoin atm makasi","nakit para ile bitcoin almak maliyet","btm vs borsa"],
  },
  "bitcoin-servet-yuzdelik-dilim-hesaplama": {
    title: "Bitcoin Servet Yüzdelik Dilim Hesaplama — On-Chain Sıralama | BTCCO",
    description: "Cüzdanınızdaki Bitcoin miktarının küresel blokzincir varlık dağılımında en zengin yüzde kaçlık dilime girdiğini öğrenin.",
    keywords: ["bitcoin servet yuzdelik dilim hesaplama","bitcoin zenginlik siralamasi","en zengin yuzde 1 bitcoin sahipleri","on chain btc cuzdan dagilimi","kac bitcoin ile hangi dilimdesiniz"],
  },
  "kripto-maliyet-dusurme-hesaplama": {
    title: "Kripto Maliyet Düşürme Hesaplama — Başabaş (Break-Even) Noktası | BTCCO",
    description: "Düşüşlerde ek alım yaparak ortalama maliyetinizi ne kadar aşağı çektiğinizi ve kâra geçiş (başabaş) noktanızı anında hesaplayın.",
    keywords: ["kripto maliyet dusurme hesaplama","average down hesaplama","ortalama maliyet dusurme btc","basabas noktasi trading","zarardayken ekleme yapma"],
  },
  "bitcoin-ayi-piyasasi-dip-hesaplama": {
    title: "Bitcoin Ayı Piyasası Dip Hesaplama — Tarihi Düşüşler ve Dip Analizi | BTCCO",
    description: "Önceki ayı piyasalarında yaşanan -%84 ve -%77'lik tarihi tepe-dip düşüşlerini modelleyerek olası birikim bölgelerini belirleyin.",
    keywords: ["bitcoin ayi piyasasi dip hesaplama","ayida bitcoin nereye kadar duser","tarihsel drawdown dongusu btc","kripto kisi dip noktasi","ayi sezonu alim bolgesi"],
  },
  "kripto-borsa-komisyon-karsilastirma": {
    title: "Kripto Borsa Komisyon Karşılaştırma — Binance, Paribu, BtcTurk | BTCCO",
    description: "Yerli ve yabancı kripto para borsalarının spot alım-satım, piyasa yapıcı ve alıcı komisyon oranlarını karşılaştırarak kârlı çıkın.",
    keywords: ["kripto borsa komisyon karsilastirma","en ucuz komisyonlu kripto borsasi turkiye","maker taker komisyon btc","binance vs btcturk komisyon","daha az komisyon odeme kripto"],
  },
  "bitcoin-stock-to-flow-modeli": {
    title: "Bitcoin Stock-to-Flow Modeli (S2F) — Kıtlık Oranı ve Değerleme | BTCCO",
    description: "PlanB'nin meşhur S2F modeliyle Bitcoin'in arz kıtlığına dayalı teorik değerini güncel spot fiyatla interaktif olarak kıyaslayın.",
    keywords: ["bitcoin stock to flow modeli","planb s2f hesaplama turkce","kitlik oranina gore bitcoin fiyati","stock to flow grafigi btc","matematiksel degerleme modeli"],
  },
  "bitcoin-emeklilik-fire-hesaplama": {
    title: "Bitcoin ile Erken Emeklilik Hesaplama — Finansal Özgürlük (FIRE) | BTCCO",
    description: "Bitcoin birikimlerinizle finansal bağımsızlık ve erken emeklilik (FIRE) hedefinizi güvenli yıllık çekim oranıyla (SWR) planlayın.",
    keywords: ["bitcoin emeklilik fire hesaplama","bitcoin ile erken emeklilik","fire hareketi kripto turkiye","guvenli cekim orani bitcoin","kripto ile maassiz yasamak"],
  },
  "kripto-kar-hedefi-take-profit-hesaplama": {
    title: "Kripto Kâr Hedefi (Take Profit) Hesaplama — Kademeli Kâr Satışı | BTCCO",
    description: "Kademeli kâr satışı (Scale-Out Take Profit) hedeflerinizi ve risk-kazanç oranınızı işleme girmeden profesyonelce planlayın.",
    keywords: ["kripto kar hedefi take profit hesaplama","kademeli kar satisi nasil yapilir","risk kazanc orani trading","bitcoin nerede satilir","take profit stratejisi"],
  },
};

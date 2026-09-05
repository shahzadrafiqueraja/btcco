import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hakkımızda — Jawad JD Tarafından Geliştirilen Bitcoin Araçları | BTCCO",
  description:
    "14 yıllık web geliştirme ve SEO tecrübesine sahip, aktif kripto para traderı Jawad JD tarafından kurulan BTCCO platformunun kuruluş hikayesi ve vizyonu.",
  alternates: {
    canonical: "https://btcco.online/tr/hakkimizda",
    languages: {
      en: "https://btcco.online/about",
      es: "https://btcco.online/es/sobre-nosotros",
      de: "https://btcco.online/de/ueber-uns",
      fr: "https://btcco.online/fr/a-propos",
      pt: "https://btcco.online/pt/sobre-nos",
      it: "https://btcco.online/it/chi-siamo",
      nl: "https://btcco.online/nl/over-ons",
      pl: "https://btcco.online/pl/o-nas",
      tr: "https://btcco.online/tr/hakkimizda",
      sv: "https://btcco.online/sv/om-oss",
      ro: "https://btcco.online/ro/despre-noi",
      id: "https://btcco.online/id/tentang-kami",
      ru: "https://btcco.online/ru/o-nas",
      uk: "https://btcco.online/uk/pro-nas",
      vi: "https://btcco.online/vi/ve-chung-toi",
      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",
      ko: "https://btcco.online/ko/hoesa-sogae",
      zh: "https://btcco.online/zh/guanyu-women",
      ar: "https://btcco.online/ar/man-nahnu",
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Hakkımızda — BTCCO",
    description: "Matematiksel kesinliğe önem veren kripto yatırımcıları için yazılımcı ve trader gözüyle geliştirilmiş profesyonel Bitcoin araçları.",
    type: "website",
    url: "https://btcco.online/tr/hakkimizda",
  },
};

export default function HakkimizdaPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Hakkımızda — BTCCO",
    "url": "https://btcco.online/tr/hakkimizda",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Web Geliştirici & Kripto Trader",
      "description": "14 yıllık SEO ve yazılım mühendisliği tecrübesine sahip bağımsız geliştirici ve aktif Bitcoin yatırımcısı.",
      "knowsAbout": ["Bitcoin", "Kripto Para", "SEO", "Yazılım Geliştirme", "Finansal Modeller", "Trading"],
    },
    "publisher": { "@type": "Organization", "name": "BTCCO", "url": "https://btcco.online" },
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        BTCCO Hakkında ve Geliştirici Bilgileri
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Kurucu, Web Geliştirici & Kripto Traderı
        </h2>
        <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
          Ben Jawad JD. 14 yılı aşkın süredir yazılım mimarisi ve arama motoru optimizasyonu (SEO) alanlarında çalışıyor, aynı zamanda kripto para piyasalarında aktif olarak işlem yapıyorum. BTCCO platformunu tek bir ana gaye ile hayata geçirdim: Türkiye'deki ve dünyadaki kripto para meraklılarına hiçbir üyelik ücreti veya kayıt bariyeri olmaksızın en doğru, şeffaf ve profesyonel analitik araçları sunmak.
        </p>
        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--foreground)" }}>
          Misyonumuz: Matematiksel Şeffaflık ve Tam Gizlilik
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          İnternetteki pek çok hesaplayıcı alım-satım komisyonlarını, fonlama oranlarını ve döviz kuru makaslarını ihmal eder. BTCCO üzerinde sunduğumuz her araç, gerçek borsa koşullarını yansıtan formüllere ve anlık API verilerine dayanır. Üstelik tüm hesaplamalar tarayıcınızda yerel olarak çalışır; girdiğiniz hiçbir tutar veya portföy verisi sunucularımıza kaydedilmez.
        </p>
      </div>
    </div>
  );
}

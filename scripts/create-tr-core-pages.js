const fs = require("fs");
const path = require("path");

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

ensureDir("src/app/tr");
ensureDir("src/app/tr/araclar");
ensureDir("src/app/tr/hakkimizda");
ensureDir("src/app/tr/gizlilik");
ensureDir("src/app/tr/kosullar");

// 1. src/app/tr/page.tsx
const trHome = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridTr from "@/components/ToolsGridTr";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Ücretsiz Profesyonel Bitcoin ve Kripto Para Hesaplama Araçları",
  description:
    "Komisyonsuz net kâr/zarar (PnL) hesaplama, DCA simülatörü, Satoshi TL çevirici, madencilik kârlılığı ve canlı piyasa analizi sunan kapsamlı ücretsiz Bitcoin araçları.",
  alternates: {
    canonical: "https://btcco.online/tr",
    languages: {
      en: "https://btcco.online",
      es: "https://btcco.online/es",
      de: "https://btcco.online/de",
      fr: "https://btcco.online/fr",
      pt: "https://btcco.online/pt",
      it: "https://btcco.online/it",
      nl: "https://btcco.online/nl",
      pl: "https://btcco.online/pl",
      tr: "https://btcco.online/tr",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Ücretsiz Profesyonel Bitcoin ve Kripto Para Hesaplama Araçları",
    description:
      "Ücretsiz profesyonel Bitcoin hesaplayıcıları: net kâr hesaplama, DCA birikim simülatörü, canlı Satoshi/TL çevirici ve piyasa analiz göstergeleri.",
    url: "https://btcco.online/tr",
    siteName: "BTCCO",
    type: "website",
    locale: "tr_TR",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Ücretsiz Profesyonel Bitcoin ve Kripto Para Hesaplama Araçları",
    description:
      "Ücretsiz profesyonel Bitcoin hesaplayıcıları: net kâr, DCA simülatörü, canlı Satoshi TL çevirici.",
  },
};

export default async function HomePageTr() {
  const btcPrice = await getBTCPrice();

  return (
    <div className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden px-4 pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div
            className="h-[350px] w-[600px] rounded-full opacity-15 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-4 py-1.5 text-xs font-medium text-[var(--accent)]">
            <span>₿</span>
            <span>Ücretsiz Kripto Araç Paketi · Kayıt Yok, Limit Yok</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Profesyonel Bitcoin Araçları,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              %100 Ücretsiz
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Borsa komisyonları düşülmüş net kâr/zarar hesaplama, düzenli alım (DCA) simülatörü, anlık Satoshi/TL çevirici ve canlı piyasa teknik göstergeleri.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/tr/araclar/bitcoin-kar-hesaplama"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Kâr Hesaplayıcı
            </Link>
            <Link
              href="/tr/araclar/bitcoin-dca-hesaplama"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              DCA Simülatörü
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="GÜNCEL CANLI BİTCOİN FİYATI" lang="tr" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="tr" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Tüm Kripto Para ve Bitcoin Hesaplayıcıları
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            35'ten fazla gelişmiş finansal hesaplama ve analiz aracını hiçbir sınır olmadan kullanın.
          </p>
        </div>

        <ToolsGridTr />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/tr/page.tsx", trHome, "utf-8");

// 2. src/app/tr/araclar/page.tsx
const trCatalog = `import type { Metadata } from "next";
import ToolsGridTr from "@/components/ToolsGridTr";

export const metadata: Metadata = {
  title: "Tüm Ücretsiz Bitcoin ve Kripto Para Araçları | BTCCO",
  description:
    "35'ten fazla ücretsiz Bitcoin aracını keşfedin: net kâr, DCA simülasyonu, Satoshi TL çevirici, madencilik kârlılığı ve grafik analizleri. Kayıt olmadan anında kullanın.",
  alternates: {
    canonical: "https://btcco.online/tr/araclar",
    languages: {
      en: "https://btcco.online/tools",
      es: "https://btcco.online/es/herramientas",
      de: "https://btcco.online/de/werkzeuge",
      fr: "https://btcco.online/fr/outils",
      pt: "https://btcco.online/pt/ferramentas",
      it: "https://btcco.online/it/strumenti",
      nl: "https://btcco.online/nl/tools",
      pl: "https://btcco.online/pl/narzedzia",
      tr: "https://btcco.online/tr/araclar",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageTr() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Tüm Bitcoin ve Kripto Para Araçları
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35'ten fazla profesyonel hesaplayıcı — %100 ücretsiz, kayıt gerekmeden, can sıkıcı reklamlar olmadan.
      </p>
      <ToolsGridTr />
    </div>
  );
}
`;
fs.writeFileSync("src/app/tr/araclar/page.tsx", trCatalog, "utf-8");

// 3. src/app/tr/hakkimizda/page.tsx
const trAbout = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/tr/hakkimizda/page.tsx", trAbout, "utf-8");

// 4. src/app/tr/gizlilik/page.tsx
const trPrivacy = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gizlilik Politikası (KVKK / GDPR) | BTCCO",
  description: "BTCCO platformunda kişisel verilerin korunması, çerez kullanımı ve KVKK/GDPR uyumluluğu hakkında bilgilendirme.",
  alternates: {
    canonical: "https://btcco.online/tr/gizlilik",
    languages: {
      en: "https://btcco.online/privacy",
      es: "https://btcco.online/es/privacidad",
      de: "https://btcco.online/de/datenschutz",
      fr: "https://btcco.online/fr/confidentialite",
      pt: "https://btcco.online/pt/privacidade",
      it: "https://btcco.online/it/privacy",
      nl: "https://btcco.online/nl/privacy",
      pl: "https://btcco.online/pl/prywatnosc",
      tr: "https://btcco.online/tr/gizlilik",
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function GizlilikPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Gizlilik Politikası (KVKK / GDPR Uyumlu)
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          BTCCO (btcco.online) olarak ziyaretçilerimizin gizliliğine azami hassasiyet gösteriyoruz. Bu Gizlilik Politikası, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve Avrupa Genel Veri Koruma Tüzüğü (GDPR) kapsamında veri güvenliği ilkelerimizi açıklar.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Yerel ve Anonim Veri İşleme</h2>
        <p>
          Hesaplama araçlarımıza girdiğiniz finansal tutarlar, alım fiyatları, bakiye bilgileri ve simülasyon parametreleri sadece sizin cihazınızda (Client-Side) işlenir. Hiçbir finansal girdi uzak sunucularımıza iletilmez, depolanmaz veya üçüncü şahıslarla paylaşılmaz.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/tr/gizlilik/page.tsx", trPrivacy, "utf-8");

// 5. src/app/tr/kosullar/page.tsx
const trTerms = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kullanım Koşulları ve Yasal Sorumluluk Reddi | BTCCO",
  description: "BTCCO platformunun kullanım koşulları, fikri mülkiyet hakları ve finansal tavsiye niteliği taşımayan sorumluluk reddi beyanı.",
  alternates: {
    canonical: "https://btcco.online/tr/kosullar",
    languages: {
      en: "https://btcco.online/terms",
      es: "https://btcco.online/es/terminos",
      de: "https://btcco.online/de/nutzungsbedingungen",
      fr: "https://btcco.online/fr/conditions",
      pt: "https://btcco.online/pt/termos",
      it: "https://btcco.online/it/termini",
      nl: "https://btcco.online/nl/voorwaarden",
      pl: "https://btcco.online/pl/regulamin",
      tr: "https://btcco.online/tr/kosullar",
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function KosullarPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Kullanım Koşulları ve Yasal Uyarı
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          BTCCO web sitesine erişerek veya sunduğumuz araçları kullanarak aşağıdaki koşulları peşinen kabul etmiş sayılırsınız.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Yatırım Tavsiyesi Niteliği Taşımama</h2>
        <p>
          BTCCO üzerindeki hesaplayıcılar, modeller ve içerikler yalnızca matematiksel simülasyon ve eğitim maksatlıdır. Bu sitede yer alan hiçbir bilgi, Sermaye Piyasası Kurulu (SPK) veya uluslararası finansal regülatörler kapsamında bir yatırım danışmanlığı, alım-satım sinyali ya da portföy yönetimi tavsiyesi oluşturmaz. Kripto varlıklar yüksek volatilite barındırır. İşlemlerinizde kaybetmeyi göze alabileceğinizden fazla sermaye riske etmeyiniz.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/tr/kosullar/page.tsx", trTerms, "utf-8");

console.log("Created all 5 Turkish core pages!");
const fs = require('fs');
const path = require('path');

const dirId = path.join('src', 'app', 'id');
const dirAlat = path.join(dirId, 'alat');
const dirTentangKami = path.join(dirId, 'tentang-kami');
const dirKebijakan = path.join(dirId, 'kebijakan-privasi');
const dirSyarat = path.join(dirId, 'syarat-ketentuan');

[dirId, dirAlat, dirTentangKami, dirKebijakan, dirSyarat].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Indonesian Homepage (src/app/id/page.tsx)
const homepageContent = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridId from "@/components/ToolsGridId";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Kalkulator Bitcoin & Kripto Profesional Gratis",
  description:
    "Hitung laba bersih dengan potongan biaya exchange, simulasi nabung rutin DCA, konverter live Satoshi ke Rupiah (IDR), kalkulator mining, dan analisis teknikal.",
  alternates: {
    canonical: "https://btcco.online/id",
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
      sv: "https://btcco.online/sv",
      ro: "https://btcco.online/ro",
      id: "https://btcco.online/id",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Kalkulator Bitcoin & Kripto Profesional Gratis",
    description:
      "Kalkulator Bitcoin gratis: laba bersih terpotong fee, simulasi nabung rutin DCA, konverter instan Satoshi ke Rupiah, dan indikator sentimen pasar real-time.",
    url: "https://btcco.online/id",
    siteName: "BTCCO",
    type: "website",
    locale: "id_ID",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Kalkulator Bitcoin & Kripto Profesional Gratis",
    description:
      "Kalkulator profesional Bitcoin: laba bersih, simulasi DCA, konverter live Satoshi ke IDR.",
  },
};

export default async function HomePageId() {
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
            <span>Rangkaian Alat Kripto Lengkap · Tanpa Registrasi, Bebas Akses</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Alat Profesional Bitcoin,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Gratis
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Kalkulasi laba/rugi bersih dengan pemotongan biaya transaksi exchange, simulasi nabung rutin DCA, konverter waktu nyata Satoshi ke Rupiah (IDR), dan indikator teknikal live.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/id/alat/kalkulator-keuntungan-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Kalkulator Keuntungan
            </Link>
            <Link
              href="/id/alat/kalkulator-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Simulator DCA
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="HARGA LIVE BITCOIN WAKTU NYATA" lang="id" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="id" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Semua Kalkulator Bitcoin dan Kripto
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Jelajahi 35 alat analisis kuantitatif dan kalkulator finansial tingkat lanjut tanpa batasan apa pun.
          </p>
        </div>

        <ToolsGridId />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirId, 'page.tsx'), homepageContent, 'utf8');

// 2. Indonesian Tools Catalog (src/app/id/alat/page.tsx)
const catalogContent = `import type { Metadata } from "next";
import ToolsGridId from "@/components/ToolsGridId";

export const metadata: Metadata = {
  title: "Semua Alat Gratis Bitcoin & Kripto | BTCCO",
  description:
    "Jelajahi lebih dari 35 kalkulator Bitcoin gratis: laba bersih, simulasi DCA, konverter Satoshi ke Rupiah, profitabilitas mining, dan analisis teknikal.",
  alternates: {
    canonical: "https://btcco.online/id/alat",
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
      sv: "https://btcco.online/sv/verktyg",
      ro: "https://btcco.online/ro/instrumente",
      id: "https://btcco.online/id/alat",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageId() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Semua Alat Bitcoin dan Kripto
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 kalkulator profesional — 100% gratis, tanpa pendaftaran, dan tanpa iklan yang mengganggu.
      </p>
      <ToolsGridId />
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirAlat, 'page.tsx'), catalogContent, 'utf8');

// 3. Indonesian About Page (src/app/id/tentang-kami/page.tsx)
const aboutContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami — Alat Bitcoin Dibuat oleh Jawad JD | BTCCO",
  description:
    "Pelajari kisah di balik BTCCO, platform alat kripto independen yang dibangun oleh Jawad JD — pengembang web, pakar SEO (14 tahun pengalaman), dan trader kripto aktif.",
  alternates: {
    canonical: "https://btcco.online/id/tentang-kami",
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
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Tentang Kami — BTCCO",
    description: "Alat profesional Bitcoin yang dikembangkan oleh seorang insinyur perangkat lunak dan trader aktif untuk investor yang memprioritaskan presisi matematis.",
    type: "website",
    url: "https://btcco.online/id/tentang-kami",
  },
};

export default function TentangKamiPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Tentang Kami — BTCCO",
    "url": "https://btcco.online/id/tentang-kami",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Pengembang Web, Pakar SEO & Trader Kripto Aktif",
      "description": "Pengembang independen dan investor aktif Bitcoin dengan pengalaman 14 tahun dalam rekayasa web dan optimasi SEO mesin pencari.",
      "knowsAbout": ["Bitcoin", "Mata Uang Kripto", "SEO", "Pengembangan Web", "Pemodelan Finansial", "Trading"],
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
        Tentang BTCCO dan Pendiri
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Jawad JD — Pendiri, Pengembang Web & Trader Kripto Aktif
        </h2>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
          Saya telah berkecimpung dalam dunia rekayasa perangkat lunak web dan optimasi mesin pencari (SEO) selama lebih dari 14 tahun, serta aktif memperdagangkan Bitcoin dan aset digital sejak 2017. Selama bertahun-tahun di pasar kripto, saya telah menguji puluhan kalkulator online — dan hampir semuanya mengalami kekurangan fatal yang sama: pemuatan halaman lambat, rumus perhitungan yang buram, banjir iklan yang mengganggu, serta pengabaian total terhadap biaya komisi exchange dan selisih kurs spread.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Saya membangun BTCCO untuk menghadirkan alternatif yang cepat, transparan, dan dapat diandalkan. Seluruh 35 alat dibangun menggunakan Next.js dan teknologi web modern untuk kalkulasi kilat langsung di peramban web Anda — tanpa perlu membuat akun, tanpa pelacakan data pribadi, dan 100% gratis selamanya.
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Filosofi Kami</h2>
        <p>
          Kami meyakini bahwa setiap investor kripto berhak mendapatkan akses ke alat komputasi matematis yang objektif. Baik Anda ingin menghitung keuntungan bersih setelah dipotong komisi exchange, mensimulasikan akumulasi jangka panjang nabung rutin Dollar Cost Averaging (DCA), ataupun mengonversi Satoshi ke Rupiah (IDR) secara akurat, seluruh formula perhitungan kami disajikan secara transparan.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Standar Kualitas & E-E-A-T</h2>
        <p>
          Panduan edukatif dan uraian finansial di BTCCO ditulis langsung dari perspektif seorang pelaku pasar dan trader aktif tanpa menyembunyikan risiko yang sebenarnya: pasar kripto memiliki volatilitas tinggi, dan alat kami dirancang untuk memberikan landasan keputusan rasional berbasis angka — bukan spekulasi yang menyesatkan.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirTentangKami, 'page.tsx'), aboutContent, 'utf8');

// 4. Indonesian Privacy Policy (src/app/id/kebijakan-privasi/page.tsx)
const privacyContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kebijakan Privasi & Perlindungan Data | BTCCO",
  description: "Kebijakan privasi dan transparansi data di BTCCO. Semua kalkulasi berjalan secara lokal di browser Anda tanpa penyimpanan data pribadi.",
  alternates: {
    canonical: "https://btcco.online/id/kebijakan-privasi",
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
      sv: "https://btcco.online/sv/integritetspolicy",
      ro: "https://btcco.online/ro/politica-de-confidentialitate",
      id: "https://btcco.online/id/kebijakan-privasi",
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function KebijakanPrivasiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Kebijakan Privasi &amp; Perlindungan Data
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Di BTCCO (btcco.online), yang dapat diakses melalui https://btcco.online, privasi para pengunjung kami merupakan prioritas utama. Dokumen kebijakan ini menjelaskan jenis informasi yang diproses dan komitmen kami dalam menjaga kerahasiaan data Anda.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>1. Komputasi Eksklusif Sisi Klien (Client-Side)</h2>
        <p>
          Semua angka finansial, portofolio aset, harga beli/jual, dan parameter yang Anda masukkan ke dalam kalkulator kami diproses 100% secara lokal di browser perangkat Anda melalui JavaScript. Kami tidak pernah mengumpulkan, mentransmisikan, atau menyimpan data transaksi pribadi Anda ke server mana pun.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>2. Berkas Log Standar (Server Logs)</h2>
        <p>
          BTCCO mengikuti prosedur standar dalam penggunaan berkas catatan server (log files). Informasi yang terekam meliputi alamat protokol internet (IP), tipe peramban, penyedia layanan internet (ISP), serta tanggal dan waktu kunjungan untuk keperluan pemeliharaan teknis jaringan, pencegahan serangan siber, dan analisis tren agregat tanpa menghubungkannya dengan identitas pribadi.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>3. Cookie dan Pihak Ketiga</h2>
        <p>
          Situs kami dapat menggunakan cookie untuk mengoptimalkan fungsionalitas teknis serta menampilkan iklan melalui mitra pihak ketiga tepercaya seperti Google AdSense. Pihak ketiga dapat memanfaatkan cookie untuk menyajikan iklan yang relevan berdasarkan kunjungan pengguna. Anda dapat menonaktifkan cookie kapan saja melalui pengaturan peramban Anda.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>4. Hak Privasi Anda</h2>
        <p>
          Karena BTCCO tidak mewajibkan pembuatan akun pengguna, tidak meminta alamat email, dan tidak menyimpan data profil individu, privasi identitas Anda terlindungi sepenuhnya secara mandiri saat menggunakan seluruh layanan kami.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirKebijakan, 'page.tsx'), privacyContent, 'utf8');

// 5. Indonesian Terms of Service (src/app/id/syarat-ketentuan/page.tsx)
const termsContent = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan serta Penafian Risiko Finansial | BTCCO",
  description: "Syarat dan ketentuan umum penggunaan situs dan penafian risiko finansial investasi aset kripto di BTCCO.",
  alternates: {
    canonical: "https://btcco.online/id/syarat-ketentuan",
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
      sv: "https://btcco.online/sv/anvandarvillkor",
      ro: "https://btcco.online/ro/termeni-si-conditii",
      id: "https://btcco.online/id/syarat-ketentuan",
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function SyaratKetentuanPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Syarat &amp; Ketentuan serta Penafian Risiko
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Selamat datang di BTCCO. Dengan mengakses dan menggunakan situs web ini, Anda menyatakan setuju untuk terikat oleh syarat dan ketentuan penggunaan ini serta peraturan perundang-undangan yang berlaku.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Penafian Risiko Finansial (Disclaimer)</h2>
        <p>
          Seluruh konten, hasil kalkulasi numerik, grafik indikator, dan panduan analitis yang disediakan di BTCCO tidak merupakan saran keuangan, anjuran investasi, nasihat perpajakan, maupun rekomendasi hukum. Semua alat disediakan murni untuk keperluan informasi dan edukasi. Perdagangan aset kripto memiliki tingkat risiko kerugian modal yang tinggi.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Data Pasar dan Kurs Real-Time</h2>
        <p>
          Harga spot Bitcoin, data kurs mata uang, dan metrik jaringan diperoleh melalui API publik pihak ketiga. Kendati kami berupaya semaksimal mungkin menjaga keakuratan data, kami tidak memberikan jaminan bahwa data tersebut bebas dari kesalahan, lengkap, atau selalu tepat waktu setiap saat.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Hak Kekayaan Intelektual</h2>
        <p>
          Kode sumber, arsitektur desain, konten panduan edukasi, dan tata letak platform adalah milik BTCCO dan dilindungi oleh undang-undang hak cipta.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Batasan Tanggung Jawab</h2>
        <p>
          BTCCO beserta pengelolanya tidak bertanggung jawab atas segala bentuk kerugian finansial langsung maupun tidak langsung yang timbul akibat keputusan investasi yang Anda buat berdasarkan hasil kalkulasi di situs ini.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirSyarat, 'page.tsx'), termsContent, 'utf8');

console.log('Successfully created all 5 Indonesian core pages!');

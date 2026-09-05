import type { Metadata } from "next";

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

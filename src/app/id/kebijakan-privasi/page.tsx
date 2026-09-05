import type { Metadata } from "next";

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
      ru: "https://btcco.online/ru/politika-konfidencialnosti",
      uk: "https://btcco.online/uk/polityka-konfidentsiinosti",
      vi: "https://btcco.online/vi/chinh-sach-bao-mat",
      ja: "https://btcco.online/ja/puraibasi-porisi",
      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
      zh: "https://btcco.online/zh/yinsi-zhengce",
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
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

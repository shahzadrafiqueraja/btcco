import type { Metadata } from "next";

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
      ru: "https://btcco.online/ru/usloviya-ispolzovaniya",
      uk: "https://btcco.online/uk/umovy-vykorystannya",
      vi: "https://btcco.online/vi/dieu-khoan-su-dung",
      ja: "https://btcco.online/ja/riyou-kiyaku",
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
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

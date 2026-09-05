import type { Metadata } from "next";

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

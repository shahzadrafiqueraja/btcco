import type { Metadata } from "next";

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

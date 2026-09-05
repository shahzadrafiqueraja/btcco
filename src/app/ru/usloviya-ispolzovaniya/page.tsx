import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Условия Использования и Предупреждение о Рисках | BTCCO",
  description: "Правила и условия использования платформы BTCCO, а также отказ от ответственности и предупреждение о финансовых рисках криптовалют.",
  alternates: {
    canonical: "https://btcco.online/ru/usloviya-ispolzovaniya",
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

export default function UsloviyaIspolzovaniyaPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Условия Использования &amp; Отказ от Ответственности
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          Добро пожаловать на BTCCO. Используя этот веб-сайт, вы выражаете полное согласие с данными условиями использования и применимым законодательством.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Отказ от Финансовой Ответственности (Disclaimer)</h2>
        <p>
          Никакая информация, расчетные значения, индикаторы или образовательные статьи, представленные на BTCCO, не являются инвестиционной рекомендацией, финансовой консультацией или призывом к покупке/продаже активов. Торговля криптовалютами сопряжена с высоким риском потери капитала.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Рыночные Данные и Котировки</h2>
        <p>
          Котировки Bitcoin, курсы фиатных валют и данные блокчейна загружаются через сторонние публичные API. Несмотря на все усилия по поддержанию максимальной точности данных, мы не гарантируем их абсолютную безошибочность или непрерывность в режиме реального времени.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Интеллектуальная Собственность</h2>
        <p>
          Исходный код, дизайн интерфейса, методология расчетов и образовательные материалы являются собственностью BTCCO и защищены законами об авторском праве.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Ограничение Ответственности</h2>
        <p>
          BTCCO и администраторы сайта не несут ответственности за любые прямые или косвенные финансовые убытки, возникшие в результате принятия решений на основе расчетов на данном сайте.
        </p>
      </div>
    </div>
  );
}

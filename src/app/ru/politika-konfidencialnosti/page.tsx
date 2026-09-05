import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Политика Конфиденциальности и Защита Данных | BTCCO",
  description: "Политика конфиденциальности и прозрачности данных на BTCCO. Все финансовые расчеты выполняются локально в вашем браузере без сохранения на сервере.",
  alternates: {
    canonical: "https://btcco.online/ru/politika-konfidencialnosti",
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

export default function PolitikaKonfidencialnostiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--foreground)" }}>
        Политика Конфиденциальности и Защита Данных
      </h1>
      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <p>
          На платформе BTCCO (btcco.online), доступной по адресу https://btcco.online, конфиденциальность наших посетителей имеет первостепенное значение. Данный документ описывает правила обработки технической информации и нашу приверженность защите вашей анонимности.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>1. Локальные Вычисления в Браузере (Client-Side)</h2>
        <p>
          Все финансовые суммы, балансы портфелей, цены входа/выхода и торговые параметры, которые вы вводите в наши калькуляторы, обрабатываются на 100% локально в вашем веб-браузере посредством JavaScript. Мы никогда не собираем, не передаем и не сохраняем эти данные на наших серверах.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>2. Стандартные Серверные Логи</h2>
        <p>
          BTCCO следует общепринятым процедурам использования лог-файлов серверов. Фиксируемая техническая информация включает IP-адрес, тип браузера, интернет-провайдера (ISP), дату и время визита исключительно для предотвращения сетевых атак, администрирования сервера и общего анализа трафика. Эти данные не связаны с личностью пользователя.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>3. Файлы Cookie и Сторонние Сервисы</h2>
        <p>
          Сайт может использовать cookie для поддержки базовой технической функциональности и показа рекламы через надежных партнеров, таких как Google AdSense. Сторонние поставщики используют файлы cookie для показа объявлений на основе посещений сайта. Вы можете в любой момент отключить cookie в настройках своего браузера.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>4. Ваши Права</h2>
        <p>
          Поскольку BTCCO не требует создания учетной записи, не запрашивает адреса электронной почты или имена и не собирает профили пользователей, ваша конфиденциальность гарантирована изначально при использовании всех возможностей сайта.
        </p>
      </div>
    </div>
  );
}

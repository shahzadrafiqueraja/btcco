import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Політика Конфіденційності | BTCCO",
  description: "Політика конфіденційності BTCCO: ми не збираємо та не зберігаємо ваші фінансові дані, адреси гаманців чи розрахунки.",
  alternates: {
    canonical: "https://btcco.online/uk/polityka-konfidentsiinosti",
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

export default function PolitykaKonfidentsiinostiPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Політика Конфіденційності
      </h1>
      <div className="rounded-xl p-6 space-y-6 text-sm leading-relaxed" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
        <p><strong>Дата набрання чинності:</strong> 1 січня 2026 року</p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">1. Загальні Положення</h2>
        <p>
          Платформа BTCCO (&ldquo;ми&rdquo;, &ldquo;наш&rdquo; або &ldquo;сервіс&rdquo;) надає безкоштовні інструменти та калькулятори для роботи з Bitcoin та іншими цифровими активами. Ми дотримуємося суворих принципів поваги до конфіденційності наших користувачів.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">2. Локальна Обробка Даних (Client-Side)</h2>
        <p>
          Усі вхідні параметри, які ви вказуєте в наших калькуляторах (ціни покупки, суми угод, баланси портфелів, рівні кредитного плеча тощо), обробляються виключно локально за допомогою JavaScript у вашому веб-браузері. Жодні фінансові значення не відправляються і не зберігаються на наших серверах.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">3. Файли Cookie та Аналітика</h2>
        <p>
          Ми можемо використовувати стандартні технічні файли cookie для збереження обраної мови інтерфейсу або налаштувань відображення, а також анонімні знеособлені аналітичні метрики для покращення продуктивності сайту.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">4. Зовнішні API</h2>
        <p>
          Для отримання живих ринкових котирувань Bitcoin та рекомендованих комісій мемпулу сайт виконує прямі запити до публічних API криптовалютних агрегаторів (наприклад, CoinGecko, Mempool.space). Ці запити не містять жодних персональних даних.
        </p>
      </div>
    </div>
  );
}

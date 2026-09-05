import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "О нас — Инструменты Bitcoin от Джавада Джей-Ди | BTCCO",
  description:
    "Узнайте историю создания BTCCO, независимой платформы крипто-инструментов, созданной Джавадом Джей-Ди (Jawad JD) — веб-разработчиком, SEO-экспертом с 14-летним опытом и активным криптотрейдером.",
  alternates: {
    canonical: "https://btcco.online/ru/o-nas",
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
    title: "О нас — BTCCO",
    description: "Профессиональные инструменты Bitcoin, созданные инженером и трейдером для инвесторов, ценящих математическую точность.",
    type: "website",
    url: "https://btcco.online/ru/o-nas",
  },
};

export default function ONasPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "О нас — BTCCO",
    "url": "https://btcco.online/ru/o-nas",
    "author": {
      "@type": "Person",
      "name": "Джавад Джей-Ди (Jawad JD)",
      "jobTitle": "Веб-разработчик и активный криптотрейдер",
      "description": "Независимый разработчик и активный инвестор в Bitcoin с 14-летним стажем в веб-инженерии и поисковой оптимизации (SEO).",
      "knowsAbout": ["Bitcoin", "Криптовалюты", "SEO", "Веб-разработка", "Финансовые модели", "Трейдинг"],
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
        О BTCCO и Создателе
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-bold mb-2" style={{ color: "var(--accent)" }}>
          Джавад Джей-Ди (Jawad JD) — Основатель, Веб-Разработчик &amp; Криптотрейдер
        </h2>
        <p className="text-sm mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
          Я занимаюсь веб-разработкой и поисковой оптимизацией (SEO) более 14 лет, а также активно торгую Bitcoin и цифровыми активами с 2017 года. За годы работы на крипторынке я протестировал десятки онлайн-калькуляторов — и почти все они страдали от одних и тех же проблем: медленная загрузка, непрозрачные формулы, нагромождение рекламы и полное игнорирование комиссий биржи и спреда.
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
          Я создал BTCCO, чтобы предоставить быструю, прозрачную и честную альтернативу. Все 35 инструментов работают на базе Next.js и современных веб-технологий для мгновенных расчетов прямо в браузере — без регистрации, без сбора личных данных и на 100% бесплатно.
        </p>
      </div>

      <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Наша Философия</h2>
        <p>
          Мы уверены, что каждый инвестор в криптовалюту заслуживает доступа к точным математическим инструментам. Независимо от того, хотите ли вы рассчитать чистую прибыль после комиссий, смоделировать многолетнее накопление по стратегии DCA или перевести Сатоши в рубли по живому курсу, наши расчеты всегда открыты и объективны.
        </p>
        <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>Стандарты Качества и Экспертиза E-E-A-T</h2>
        <p>
          Образовательные руководства и финансовые пояснения на BTCCO написаны с точки зрения практикующего трейдера, без приукрашивания суровой реальности: крипторынок крайне волатилен, и наши калькуляторы созданы для того, чтобы дать вам строгий математический фундамент, а не пустые иллюзии.
        </p>
      </div>
    </div>
  );
}

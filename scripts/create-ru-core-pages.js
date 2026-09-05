const fs = require('fs');
const path = require('path');

const dirRu = path.join('src', 'app', 'ru');
const dirInstrumenty = path.join(dirRu, 'instrumenty');
const dirONas = path.join(dirRu, 'o-nas');
const dirPolitika = path.join(dirRu, 'politika-konfidencialnosti');
const dirUsloviya = path.join(dirRu, 'usloviya-ispolzovaniya');

[dirRu, dirInstrumenty, dirONas, dirPolitika, dirUsloviya].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Russian Homepage (src/app/ru/page.tsx)
const homepageContent = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridRu from "@/components/ToolsGridRu";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Бесплатные Профессиональные Калькуляторы Bitcoin и Криптовалют",
  description:
    "Точный расчет чистой прибыли с вычетом комиссий, симулятор DCA накоплений, живой конвертер Сатоши в Рубли (RUB), калькулятор майнинга и теханализ.",
  alternates: {
    canonical: "https://btcco.online/ru",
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
      ru: "https://btcco.online/ru",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Бесплатные Профессиональные Калькуляторы Bitcoin и Криптовалют",
    description:
      "Бесплатные Bitcoin калькуляторы: чистый доход после биржевых комиссий, DCA симулятор, онлайн конвертер Сатоши в рубли и рыночные индикаторы.",
    url: "https://btcco.online/ru",
    siteName: "BTCCO",
    type: "website",
    locale: "ru_RU",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Профессиональные Калькуляторы Bitcoin и Криптовалют",
    description:
      "Профессиональные калькуляторы Bitcoin: чистая прибыль, симулятор DCA, конвертер Сатоши в RUB.",
  },
};

export default async function HomePageRu() {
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
            <span>Полный набор инструментов для крипты · Без регистрации, без ограничений</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-[var(--foreground)]">
            Профессиональные Инструменты Bitcoin,{" "}
            <span
              style={{
                background:
                  "linear-gradient(135deg, var(--accent) 0%, #ffb347 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              100% Бесплатно
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-xl text-[var(--muted)] max-w-2xl mx-auto">
            Расчет чистой прибыли и убытков с вычетом биржевых комиссий, моделирование регулярных покупок DCA, онлайн конвертация Сатоши в рубли и живые индикаторы.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/ru/instrumenty/kalkulyator-pribyli-bitcoin"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
              style={{ background: "var(--accent)" }}
            >
              Калькулятор Прибыли
            </Link>
            <Link
              href="/ru/instrumenty/kalkulyator-dca-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 text-sm font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)]"
            >
              Симулятор DCA
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker Bar ──────────────────────────────────── */}
      <BTCPriceTicker price={btcPrice} label="ЖИВОЙ КУРС BITCOIN В РЕАЛЬНОМ ВРЕМЕНИ" lang="ru" />

      {/* ── Live Market Dashboard ────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-8 w-full">
        <BTCAnalysisDashboard lang="ru" />
      </section>

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <AdBanner slot="top" />
      </div>

      {/* ── Tools Section ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full" id="tools">
        <div className="mb-8">
          <h2 className="text-2xl font-bold sm:text-3xl text-[var(--foreground)]">
            Все Калькуляторы Bitcoin и Криптовалют
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Исследуйте 35 продвинутых финансовых инструментов для анализа и расчетов без ограничений.
          </p>
        </div>

        <ToolsGridRu />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 pb-12 w-full">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirRu, 'page.tsx'), homepageContent, 'utf8');

// 2. Russian Tools Catalog (src/app/ru/instrumenty/page.tsx)
const catalogContent = `import type { Metadata } from "next";
import ToolsGridRu from "@/components/ToolsGridRu";

export const metadata: Metadata = {
  title: "Все Бесплатные Инструменты Bitcoin и Криптовалют | BTCCO",
  description:
    "Исследуйте более 35 бесплатных калькуляторов Bitcoin: чистая прибыль, симуляция DCA, конвертер Сатоши в рубли, окупаемость майнинга и теханализ.",
  alternates: {
    canonical: "https://btcco.online/ru/instrumenty",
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
      ru: "https://btcco.online/ru/instrumenty",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageRu() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Все Инструменты Bitcoin и Криптовалют
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 профессиональных калькуляторов — 100% бесплатно, без регистрации и навязчивой рекламы.
      </p>
      <ToolsGridRu />
    </div>
  );
}
`;
fs.writeFileSync(path.join(dirInstrumenty, 'page.tsx'), catalogContent, 'utf8');

// 3. Russian About Page (src/app/ru/o-nas/page.tsx)
const aboutContent = `import type { Metadata } from "next";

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
`;
fs.writeFileSync(path.join(dirONas, 'page.tsx'), aboutContent, 'utf8');

// 4. Russian Privacy Policy (src/app/ru/politika-konfidencialnosti/page.tsx)
const privacyContent = `import type { Metadata } from "next";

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
`;
fs.writeFileSync(path.join(dirPolitika, 'page.tsx'), privacyContent, 'utf8');

// 5. Russian Terms of Service (src/app/ru/usloviya-ispolzovaniya/page.tsx)
const termsContent = `import type { Metadata } from "next";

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
`;
fs.writeFileSync(path.join(dirUsloviya, 'page.tsx'), termsContent, 'utf8');

console.log('Successfully created all 5 Russian core pages!');

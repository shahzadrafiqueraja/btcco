const fs = require("fs");
const path = require("path");

const dirUk = "src/app/uk";
const dirUkTools = "src/app/uk/instrumenty";
const dirUkAbout = "src/app/uk/pro-nas";
const dirUkPrivacy = "src/app/uk/polityka-konfidentsiinosti";
const dirUkTerms = "src/app/uk/umovy-vykorystannya";

[dirUk, dirUkTools, dirUkAbout, dirUkPrivacy, dirUkTerms].forEach((d) => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Home Page: src/app/uk/page.tsx
const homeUk = `import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import { SLUG_MAP } from "@/lib/slug-map";
import ToolsGridUk from "@/components/ToolsGridUk";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Безкоштовні Професійні Калькулятори Bitcoin та Криптовалют",
  description:
    "Точний розрахунок чистого прибутку з вирахуванням комісій, симулятор DCA накопичень, живий конвертер Сатоші в Гривні (UAH), калькулятор майнінгу та теханаліз.",
  alternates: {
    canonical: "https://btcco.online/uk",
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
      uk: "https://btcco.online/uk",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Безкоштовні Професійні Калькулятори Bitcoin та Криптовалют",
    description:
      "Безкоштовні Bitcoin калькулятори: чистий дохід після біржових комісій, DCA симулятор, онлайн конвертер Сатоші в гривні та ринкові індикатори.",
    url: "https://btcco.online/uk",
    siteName: "BTCCO",
    type: "website",
    locale: "uk_UA",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Професійні Калькулятори Bitcoin та Криптовалют",
    description:
      "Професійні калькулятори Bitcoin: чистий прибуток, симулятор DCA, конвертер Сатоші в UAH.",
  },
};

export default async function HomePageUk() {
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
            className="h-96 w-96 rounded-full opacity-10 blur-3xl"
            style={{ backgroundColor: "var(--accent)" }}
          />
        </div>

        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--card-border)] bg-[var(--card)] px-3.5 py-1 text-xs font-medium text-[var(--accent)]">
            <span>⚡</span>
            <span>35+ Безкоштовних Крипто-Інструментів Онлайн</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--foreground)]">
            Безкоштовні Інструменти{" "}
            <span
              className="bg-gradient-to-r from-[#f7931a] to-[#ffc043] bg-clip-text text-transparent"
            >
              Bitcoin
            </span>{" "}
            для Кожного
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--muted)]">
            Розраховуйте прибуток з повним вирахуванням біржових комісій, моделюйте стратегію DCA, конвертуйте Сатоші в гривні (UAH) та аналізуйте ринок з математичною точністю. Без реєстрації.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/uk/instrumenty"
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-black transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Переглянути Всі 35+ Інструментів
            </Link>
            <Link
              href="/uk/instrumenty/kalkulyator-prybutku-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-all hover:border-[var(--accent)] active:scale-95"
            >
              Калькулятор Прибутку
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker ───────────────────────────────────────── */}
      <BTCPriceTicker
        price={btcPrice}
        label="Ціна Bitcoin у Реальному Часі"
        lang="uk"
      />

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="my-6 flex justify-center px-4">
        <AdBanner slot="top" />
      </div>

      {/* ── Analytics Dashboard ──────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard price={btcPrice} lang="uk" />
      </div>

      {/* ── Tools Grid ───────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Каталог Криптовалютних Інструментів
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Оберіть калькулятор або конвертер для швидких та надійних фінансових розрахунків
            </p>
          </div>
        </div>

        <ToolsGridUk />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="my-8 flex justify-center px-4">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/uk/page.tsx", homeUk, "utf-8");

// 2. Tools Catalog: src/app/uk/instrumenty/page.tsx
const catalogUk = `import type { Metadata } from "next";
import ToolsGridUk from "@/components/ToolsGridUk";

export const metadata: Metadata = {
  title: "Всі Безкоштовні Інструменти Bitcoin та Криптовалют | BTCCO",
  description:
    "Досліджуйте понад 35 безкоштовних калькуляторів Bitcoin: чистий прибуток, симуляція DCA, конвертер Сатоші в гривні, окупність майнінгу та теханаліз.",
  alternates: {
    canonical: "https://btcco.online/uk/instrumenty",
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
      uk: "https://btcco.online/uk/instrumenty",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageUk() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Всі Інструменти Bitcoin та Криптовалют
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 професійних калькуляторів — 100% безкоштовно, без реєстрації та нав'язливої реклами.
      </p>
      <ToolsGridUk />
    </div>
  );
}
`;
fs.writeFileSync("src/app/uk/instrumenty/page.tsx", catalogUk, "utf-8");

// 3. About: src/app/uk/pro-nas/page.tsx
const aboutUk = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Про нас — Інструменти Bitcoin від Джавада Джей-Ді | BTCCO",
  description:
    "Дізнайтеся історію створення BTCCO, незалежної платформи крипто-інструментів, створеної Джавадом Джей-Ді (Jawad JD) — веб-розробником, SEO-експертом з 14-річним досвідом та активним криптотрейдером.",
  alternates: {
    canonical: "https://btcco.online/uk/pro-nas",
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
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Про нас — BTCCO",
    description: "Професійні інструменти Bitcoin, створені інженером і трейдером для інвесторів, які цінують математичну точність.",
    type: "website",
    url: "https://btcco.online/uk/pro-nas",
  },
};

export default function ProNasPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Про нас — BTCCO",
    "url": "https://btcco.online/uk/pro-nas",
    "author": {
      "@type": "Person",
      "name": "Джавад Джей-Ді (Jawad JD)",
      "jobTitle": "Веб-розробник та активний криптотрейдер",
      "description": "Незалежний розробник та активний інвестор у Bitcoin з 14-річним стажем у веб-інженерії та пошуковій оптимізації (SEO).",
      "knowsAbout": ["Bitcoin", "Криптовалюти", "SEO", "Веб-розробка", "Фінансові моделі", "Трейдинг"],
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
        Про BTCCO та Творця
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-semibold mb-3 text-[var(--accent)]">
          Джавад Джей-Ді (Jawad JD)
        </h2>
        <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
          Засновник, Провідний Архітектор &amp; Криптотрейдер
        </p>
        <p className="text-sm leading-relaxed mb-4 text-[var(--muted)]">
          Привіт! Я — Джавад Джей-Ді, веб-інженер, спеціаліст з алгоритмічного та пошукового SEO з понад 14 роками комерційного досвіду, а також активний трейдер та інвестор у Bitcoin.
        </p>
        <p className="text-sm leading-relaxed mb-4 text-[var(--muted)]">
          Я створив <strong>BTCCO.online</strong>, втомившись від повільних, захаращених агресивною рекламою калькуляторів, які спотворюють розрахунки прибутку і не враховують реальні комісії бірж та мережеві витрати. BTCCO побудований на принципах максимальної швидкості, математичної прозорості та повної конфіденційності користувачів.
        </p>
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          Всі обчислення виконуються на 100% локально у вашому браузері — ваші фінансові дані, обсяги балансів та розміри угод ніколи не залишають ваш пристрій.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-2xl mb-2">⚡</div>
          <h3 className="font-semibold text-base mb-2 text-[var(--foreground)]">Нульовий Витік Даних</h3>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Жодних баз даних з балансами користувачів. Усі калькулятори працюють виключно на стороні клієнта.
          </p>
        </div>
        <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-2xl mb-2">📐</div>
          <h3 className="font-semibold text-base mb-2 text-[var(--foreground)]">Математична Точність</h3>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Реальні біржові комісії мейкера і тейкера, спреди та плаваючі тарифи блокчейна замість приблизних оцінок.
          </p>
        </div>
        <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-2xl mb-2">🌍</div>
          <h3 className="font-semibold text-base mb-2 text-[var(--foreground)]">14 Мовних Локалізацій</h3>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Повна взаємна перелінковка та адаптація для світової криптоспільноти без машинного суржику.
          </p>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/uk/pro-nas/page.tsx", aboutUk, "utf-8");

// 4. Privacy: src/app/uk/polityka-konfidentsiinosti/page.tsx
const privacyUk = `import type { Metadata } from "next";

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
`;
fs.writeFileSync("src/app/uk/polityka-konfidentsiinosti/page.tsx", privacyUk, "utf-8");

// 5. Terms: src/app/uk/umovy-vykorystannya/page.tsx
const termsUk = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Умови Використання | BTCCO",
  description: "Умови використання безкоштовних фінансових інструментів та калькуляторів Bitcoin на платформі BTCCO.",
  alternates: {
    canonical: "https://btcco.online/uk/umovy-vykorystannya",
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
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function UmovyVykorystannyaPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Умови Використання
      </h1>
      <div className="rounded-xl p-6 space-y-6 text-sm leading-relaxed" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
        <p><strong>Останнє оновлення:</strong> 1 січня 2026 року</p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">1. Відмова від Фінансової Відповідальності</h2>
        <p>
          Вся інформація, калькулятори, конвертери та аналітичні моделі на платформі BTCCO надаються виключно в освітніх та ознайомчих цілях. Жодна інформація не є і не повинна розглядатися як фінансова, юридична, податкова або інвестиційна консультація.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">2. Ризики Торгівлі Криптовалютами</h2>
        <p>
          Операції з Bitcoin та іншими цифровими активами пов'язані з високим рівнем фінансового ризику. Курси криптовалют відрізняються екстремальною волатильністю, а торгівля деривативами з кредитним плечем може призвести до швидкої та повної втрати всього вашого депозиту.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">3. Точність Розробок</h2>
        <p>
          Хоча ми докладаємо максимальних зусиль для забезпечення бездоганної точності формул та алгоритмів, сервіс надається за принципом &ldquo;як є&rdquo; (as is) без будь-яких прямих чи непрямих гарантій. Завжди проводьте власний незалежний аналіз (DYOR).
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/uk/umovy-vykorystannya/page.tsx", termsUk, "utf-8");

console.log("Successfully created all 5 Ukrainian core pages!");

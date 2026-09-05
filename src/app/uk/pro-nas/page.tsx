import type { Metadata } from "next";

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
      vi: "https://btcco.online/vi/ve-chung-toi",
      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",
      ko: "https://btcco.online/ko/hoesa-sogae",
      zh: "https://btcco.online/zh/guanyu-women",
      ar: "https://btcco.online/ar/man-nahnu",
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

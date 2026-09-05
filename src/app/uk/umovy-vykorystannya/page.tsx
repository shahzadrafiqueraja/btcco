import type { Metadata } from "next";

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
      vi: "https://btcco.online/vi/dieu-khoan-su-dung",
      ja: "https://btcco.online/ja/riyou-kiyaku",
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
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

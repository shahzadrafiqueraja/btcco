import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "About BTCCO — Free Bitcoin Tools by Jawad JD | BTCCO",
  description: "BTCCO was built by Jawad JD — a developer, SEO specialist with 14 years of experience, and active crypto trader. Free Bitcoin tools for everyone, forever.",
  alternates: {
    canonical: "https://btcco.online/about",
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
  openGraph: { title: "About BTCCO", description: "Free Bitcoin & crypto tools built by a developer-SEO-trader for people tired of paying.", type: "website", url: "https://btcco.online/about" },
};

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About BTCCO",
    "url": "https://btcco.online/about",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Web Developer & SEO Specialist",
      "description": "Developer with 14 years of SEO experience and active Bitcoin trader.",
      "knowsAbout": ["Bitcoin", "Cryptocurrency", "SEO", "Web Development", "Trading"],
    },
    "publisher": { "@type": "Organization", "name": "BTCCO", "url": "https://btcco.online" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="min-h-screen" style={{ background: "var(--background)" }}>
        <div className="max-w-3xl mx-auto px-4 py-12">

          {/* Hero */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold" style={{ background: "rgba(247,147,26,0.15)", border: "2px solid var(--accent)", color: "var(--accent)" }}>
              JJ
            </div>
            <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>About BTCCO</h1>
            <p className="text-lg" style={{ color: "var(--muted)" }}>Free Bitcoin &amp; Crypto Tools — Built by a Developer Who Got Tired of Paying</p>
          </div>

          {/* Story */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>The Story Behind BTCCO</h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              <p>
                My name is <strong style={{ color: "var(--foreground)" }}>Jawad JD</strong>. I am a web developer, an SEO specialist with over <strong style={{ color: "var(--foreground)" }}>14 years of hands-on experience</strong>, and an active cryptocurrency trader. I have been building websites and ranking them on Google since before most people had heard the word &quot;SEO.&quot;
              </p>
              <p>
                Like many traders and crypto enthusiasts, I used to pay for tools that should be free. Profit calculators, DCA simulators, liquidation calculators, tax estimators — every platform wanted a subscription fee for calculations that are just math. Koinly charges $199/year. CryptoTaxCalculator charges $99+. Separate tools for every single calculation, each behind a paywall.
              </p>
              <p>
                I got tired of it. So I built BTCCO.
              </p>
              <p>
                BTCCO started as a personal project — a collection of the tools I use myself every day as a trader. Over time, it grew into something bigger: a comprehensive free toolkit for everyone who believes that basic financial calculators should not cost money. If you are making a trading decision, you should have access to accurate, fast, and free tools — full stop.
              </p>
            </div>
          </div>

          {/* Who It Is For */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Who BTCCO Is For</h2>
            <div className="space-y-3">
              {[
                { icon: "😤", title: "People tired of paid tools", desc: "If you have ever paid a monthly fee just to calculate your crypto profit or estimate your tax liability, BTCCO was built for you." },
                { icon: "📊", title: "Serious traders who need fast data", desc: "Whether you are calculating a liquidation price at 2am or checking your DCA average cost, BTCCO gives you the answer instantly — no login, no subscription, no friction." },
                { icon: "🌍", title: "Global crypto users", desc: "BTCCO is multilingual. Bitcoin is a global phenomenon and our tools should be accessible to everyone, not just English speakers." },
                { icon: "🎓", title: "New investors learning the ropes", desc: "Every tool includes detailed educational content explaining how the calculations work. Not just a number — an explanation." },
              ].map(item => (
                <div key={item.title} className="flex gap-3 p-3 rounded-lg" style={{ background: "var(--background)" }}>
                  <span className="text-xl">{item.icon}</span>
                  <div>
                    <div className="font-medium text-sm" style={{ color: "var(--foreground)" }}>{item.title}</div>
                    <div className="text-xs mt-0.5" style={{ color: "var(--muted)" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Author credentials */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>About the Author — Jawad JD</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
              {[
                { icon: "💻", label: "Web Developer", desc: "Full-stack developer building apps and websites for over a decade." },
                { icon: "🔍", label: "14 Years SEO", desc: "Deep expertise in technical SEO, content strategy, and search ranking." },
                { icon: "₿", label: "Crypto Trader", desc: "Active Bitcoin and crypto trader with real skin in the game." },
              ].map(c => (
                <div key={c.label} className="text-center p-4 rounded-lg" style={{ background: "var(--background)" }}>
                  <div className="text-2xl mb-2">{c.icon}</div>
                  <div className="font-bold text-sm mb-1" style={{ color: "var(--accent)" }}>{c.label}</div>
                  <div className="text-xs" style={{ color: "var(--muted)" }}>{c.desc}</div>
                </div>
              ))}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              Because I am both the developer and an active trader, every tool on BTCCO is designed from the perspective of someone who actually uses it. I know what information matters when you are in a trade, what the common mistakes are, and what questions traders actually ask. That experience shapes every calculator, every educational section, and every FAQ on this site.
            </p>
          </div>

          {/* Calculation Methodology & Quality Assurance */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Our Algorithmic Methodology &amp; Quality Control</h2>
            <div className="space-y-4 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              <p>
                Every calculator on BTCCO undergoes rigorous mathematical verification against live exchange matching engines (Binance, Bybit, Kraken) and established quantitative finance models:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong style={{ color: "var(--foreground)" }}>Client-Side Execution:</strong> All numerical calculations run locally inside your browser sandbox. We never send your portfolio numbers, transaction size, or private data across the network.</li>
                <li><strong style={{ color: "var(--foreground)" }}>Multi-Tier Feed Redundancy:</strong> We ingest live cryptocurrency rates with triple-layered automated failover across CoinGecko, Binance, and Coinbase APIs to prevent stale quotes.</li>
                <li><strong style={{ color: "var(--foreground)" }}>Formula Transparency:</strong> Each of our 35 tools features an open, documented formula breakdown and step-by-step worked example directly below the tool so you can independently audit the math.</li>
              </ul>
            </div>
          </div>

          {/* Our commitment */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "rgba(247,147,26,0.06)", border: "1px solid rgba(247,147,26,0.3)" }}>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--accent)" }}>Our Commitment: Always Free &amp; Independent</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              BTCCO will always remain 100% free. We monetize transparently through Google AdSense — standard non-intrusive display advertising. We will never put any calculator behind a paid subscription or paywall. We do not accept paid promotions to inflate specific altcoin rankings. For more information, please read our{" "}
              <a href="/disclaimer" className="underline" style={{ color: "var(--accent)" }}>
                Financial Disclaimer
              </a>{" "}
              and{" "}
              <a href="/privacy" className="underline" style={{ color: "var(--accent)" }}>
                Privacy Policy
              </a>.
            </p>
          </div>

          {/* Contact and Feedback */}
          <div className="rounded-xl p-6 mb-6" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-3" style={{ color: "var(--foreground)" }}>Editorial Inquiries &amp; Community Feedback</h2>
            <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>
              We welcome suggestions for new calculators, formula refinements, or bug reports. Contact our team directly:
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <a href="mailto:support@btcco.online" className="font-semibold underline" style={{ color: "var(--accent)" }}>
                support@btcco.online
              </a>
              <span style={{ color: "var(--muted)" }}>•</span>
              <a href="mailto:editorial@btcco.online" className="font-semibold underline" style={{ color: "var(--accent)" }}>
                editorial@btcco.online
              </a>
              <span style={{ color: "var(--muted)" }}>•</span>
              <a href="/contact" className="font-semibold underline" style={{ color: "var(--accent)" }}>
                Visit Support Desk →
              </a>
            </div>
          </div>

          {/* Tools count */}
          <div className="text-center p-6 rounded-xl" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <div className="text-4xl font-bold mb-1" style={{ color: "var(--accent)" }}>35+</div>
            <div className="text-sm" style={{ color: "var(--muted)" }}>Free Bitcoin &amp; Crypto Tools · No Account Required · No Paywall · Ever</div>
            <a href="/tools" className="mt-4 inline-block px-6 py-2 rounded-lg font-semibold text-sm" style={{ background: "var(--accent)", color: "#000" }}>
              Explore All 35 Tools →
            </a>
          </div>

          <p className="text-xs text-center mt-6" style={{ color: "var(--muted)" }}>
            📅 Page last reviewed &amp; updated: September 2026
          </p>
        </div>
      </div>
    </>
  );
}

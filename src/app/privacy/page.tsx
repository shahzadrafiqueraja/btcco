import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | BTCCO",
  description:
    "Official BTCCO Privacy Policy. Full transparency on Google AdSense advertising cookies, DoubleClick DART cookies, GDPR, CCPA/CPRA rights, and zero-data-harvesting policy.",
  alternates: {
    canonical: "https://btcco.online/privacy",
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

export default function PrivacyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Privacy Policy | BTCCO",
    "url": "https://btcco.online/privacy",
    "description": "Comprehensive Privacy Policy for BTCCO cryptocurrency quantitative tools.",
    "publisher": {
      "@type": "Organization",
      "name": "BTCCO",
      "url": "https://btcco.online",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="min-h-screen py-12 px-4" style={{ background: "var(--background)" }}>
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-xs" style={{ color: "var(--muted)" }}>
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span style={{ color: "var(--foreground)" }}>Privacy Policy</span>
          </nav>

          {/* Header */}
          <div className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(63,185,80,0.15)", color: "var(--success)" }}
            >
              Privacy First &amp; Transparent
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ color: "var(--foreground)" }}>
              Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Last Updated &amp; Certified: September 2026 • Effective Date: Immediately
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "1. Overview & Core Philosophy",
                content:
                  "BTCCO (btcco.online), founded and operated by Jawad JD, respects your digital privacy. Our fundamental architecture is engineered around the principle of 'Client-Side Processing'. All mathematical calculations, portfolio inputs, tax estimates, and currency conversions are computed directly in your web browser. We do not require user account registration, we do not request your real name, email, or physical address to use our tools, and we never harvest or sell your personal financial data.",
              },
              {
                title: "2. Google AdSense & Third-Party Advertising Disclosure",
                content:
                  "We display advertisements served by Google AdSense and its certified advertising network partners to support the free operation of our platform. In compliance with Google's Advertising Policies:\n\n• Google, as a third-party vendor, uses cookies to serve ads on btcco.online.\n• Google's use of advertising cookies (including the DoubleClick DART cookie) enables it and its partners to serve targeted advertisements to our users based on their visit to btcco.online and/or other sites across the Internet.\n• Users may opt out of personalized advertising by visiting Google Ads Settings at https://adssettings.google.com.\n• Alternatively, users can opt out of third-party vendor cookies for personalized advertising by visiting the Network Advertising Initiative (NAI) opt-out page at https://optout.networkadvertising.org or the Digital Advertising Alliance (DAA) at https://aboutads.info/choices.",
              },
              {
                title: "3. Cookies & Tracking Technologies",
                content:
                  "A cookie is a small piece of data stored on your computer or mobile device. BTCCO utilizes cookies strictly for the following purposes:\n\n• Essential Cookies: Necessary for page routing, dark/light theme persistence, and language preferences.\n• Advertising Cookies: Employed by Google AdSense to limit ad frequency, prevent fraud, and serve non-intrusive contextual ads.\n• Analytics Cookies: Anonymous telemetry (such as aggregated page views, general geographic country, browser type) via Google Analytics to diagnose server performance.\n\nYou have full control to block, restrict, or delete cookies at any time via your browser settings (Chrome, Safari, Firefox, Edge). Disabling cookies will not hinder your ability to use any of our 35 cryptocurrency calculators.",
              },
              {
                title: "4. Public Cryptocurrency APIs & Zero-Logging",
                content:
                  "To display real-time Bitcoin tickers, exchange fees, and market sentiment, BTCCO queries public APIs from CoinGecko, Binance, Coinbase, and Alternative.me. These network calls are entirely read-only. No user-entered calculator inputs, transaction sizes, or simulated portfolios are ever transmitted to these third-party endpoints or logged on our servers.",
              },
              {
                title: "5. European GDPR Compliance (Articles 13–22)",
                content:
                  "For users residing in the European Economic Area (EEA), United Kingdom, and Switzerland, BTCCO adheres strictly to the General Data Protection Regulation (GDPR):\n\n• Right of Access (Art. 15): Inquire what personal data is processed.\n• Right to Rectification (Art. 16): Request correction of any inaccurate information.\n• Right to Erasure / 'Be Forgotten' (Art. 17): Request deletion of personal records.\n• Right to Restriction & Data Portability (Arts. 18 & 20).\n• Right to Object (Art. 21): Object to any data processing or targeted profiling.\n\nBecause BTCCO does not operate user accounts or databases of personally identifiable information (PII), we maintain zero persistent personal records. For inquiries, contact our Data Protection Officer at privacy@btcco.online.",
              },
              {
                title: "6. California Consumer Privacy Act (CCPA / CPRA)",
                content:
                  "For residents of the State of California under the CCPA/CPRA:\n\n• Notice of Collection: We do not collect or sell personal information as defined by California law.\n• Do Not Sell or Share My Personal Information: We do not sell, rent, or trade your personal data to any third parties for monetary consideration.\n• Non-Discrimination: We provide equal service and identical calculator functionality regardless of your privacy preferences.",
              },
              {
                title: "7. Children's Online Privacy Protection Act (COPPA)",
                content:
                  "BTCCO is directed to general audiences aged 18 and older who are interested in quantitative finance and cryptocurrency education. We do not knowingly collect or solicit personal information from children under the age of 13. If we become aware that a child under 13 has provided us with personal information, we will immediately delete such data.",
              },
              {
                title: "8. Data Security Safeguards",
                content:
                  "We implement industry-standard security protocols, including full end-to-end SSL/TLS 256-bit encryption (HTTPS), strict HTTP Content Security Policies, and server-side hardening to protect our infrastructure against unauthorized access.",
              },
              {
                title: "9. Contacting Our Data Privacy Desk",
                content:
                  "If you have questions, comments, or formal requests regarding this Privacy Policy or our cookie disclosures, please contact us:\n\n• Email: privacy@btcco.online\n• Founder & Lead Administrator: Jawad JD\n• Website: https://btcco.online/contact",
              },
            ].map((section) => (
              <div
                key={section.title}
                className="rounded-xl p-6"
                style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}
              >
                <h2 className="text-lg font-bold mb-3" style={{ color: "var(--foreground)" }}>
                  {section.title}
                </h2>
                <div
                  className="text-sm leading-relaxed whitespace-pre-line"
                  style={{ color: "var(--muted)" }}
                >
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

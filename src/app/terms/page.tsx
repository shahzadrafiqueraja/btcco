import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | BTCCO",
  description:
    "Official Terms of Service for BTCCO. Terms of use, calculation warranties, intellectual property, limitation of liability, and non-advisory legal agreement.",
  alternates: {
    canonical: "https://btcco.online/terms",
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

export default function TermsPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Terms of Service | BTCCO",
    "url": "https://btcco.online/terms",
    "description": "User agreement and terms of service for BTCCO cryptocurrency tools.",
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
            <span style={{ color: "var(--foreground)" }}>Terms of Service</span>
          </nav>

          {/* Header */}
          <div className="mb-10">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              User Agreement &amp; Rules
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ color: "var(--foreground)" }}>
              Terms of Service
            </h1>
            <p className="text-sm" style={{ color: "var(--muted)" }}>
              Last Updated &amp; Effective: September 2026
            </p>
          </div>

          <div className="space-y-6">
            {[
              {
                title: "1. Agreement to Terms",
                content:
                  "By visiting, accessing, or utilizing any calculators, tools, market data, and content on BTCCO (btcco.online), you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.",
              },
              {
                title: "2. License & Intellectual Property",
                content:
                  "Permission is granted to freely use BTCCO tools for personal, educational, and non-commercial quantitative analysis. All proprietary code, algorithmic architectures, user interface designs, logos, trademarks, and documentation are the exclusive intellectual property of Jawad JD and BTCCO.\n\nYou may not:\n• Scrape, clone, or systematically extract proprietary algorithmic code without written consent;\n• Attempt to reverse engineer, decompile, or bypass any security features of the website;\n• Frame or embed the site in third-party paid services without explicit attribution and authorization.",
              },
              {
                title: "3. Educational & Mathematical Nature of Calculations",
                content:
                  "The tools and calculations on BTCCO (including but not limited to Dollar Cost Averaging simulations, Profit & Loss calculators, Staking return estimators, and Liquidation thresholds) are provided solely as mathematical simulations. All results depend entirely upon user-supplied inputs and publicly reported market quotes. They do not constitute investment recommendations or guarantees of future performance. For full details, review our Financial Disclaimer at https://btcco.online/disclaimer.",
              },
              {
                title: "4. Third-Party Links & Advertising",
                content:
                  "BTCCO displays third-party advertisements via Google AdSense and may feature informational links to external exchanges, hardware wallet providers, or crypto blockchain explorers. We do not endorse, guarantee, or assume responsibility for any products, services, or claims made on external third-party websites.",
              },
              {
                title: "5. Disclaimer of Warranties",
                content:
                  "THE MATERIALS AND TOOLS ON BTCCO ARE PROVIDED ON AN 'AS IS' AND 'AS AVAILABLE' BASIS. BTCCO MAKES NO WARRANTIES, EXPRESSED OR IMPLIED, AND HEREBY DISCLAIMS AND NEGATES ALL OTHER WARRANTIES INCLUDING, WITHOUT LIMITATION, IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, FREEDOM FROM COMPUTER VIRUSES, OR NON-INFRINGEMENT OF INTELLECTUAL PROPERTY.",
              },
              {
                title: "6. Limitation of Liability",
                content:
                  "IN NO EVENT SHALL BTCCO, ITS OPERATORS, OR FOUNDER JAWAD JD BE LIABLE FOR ANY DAMAGES WHATSOEVER (INCLUDING, WITHOUT LIMITATION, DAMAGES FOR LOSS OF CAPITAL, TRADING LOSSES, LIQUIDATIONS, DATA CORRUPTION, OR BUSINESS INTERRUPTION) ARISING OUT OF THE USE OR INABILITY TO USE THE TOOLS ON BTCCO, EVEN IF NOTIFIED ORALLY OR IN WRITING OF THE POSSIBILITY OF SUCH DAMAGE.",
              },
              {
                title: "7. Modifications to the Service and Terms",
                content:
                  "We reserve the right to modify, refine, update, or discontinue any calculator, feature, or these Terms of Service at any time without prior notice. By continuing to use BTCCO after revisions are published, you agree to be bound by the then-current version of these Terms.",
              },
              {
                title: "8. Governing Law & Contact",
                content:
                  "Any claims or disputes relating to BTCCO shall be governed by applicable legal standards without regard to its conflict of law provisions.\n\nFor legal or licensing inquiries:\n• Email: support@btcco.online\n• Compliance Desk: privacy@btcco.online\n• Online Help: https://btcco.online/contact",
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

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact Us & Support | BTCCO",
  description:
    "Get in touch with the BTCCO team. Reach out to founder Jawad JD for support, bug reports, feature requests, advertising inquiries, or data feedback.",
  alternates: {
    canonical: "https://btcco.online/contact",
  },
  openGraph: {
    title: "Contact Us & Support | BTCCO",
    description: "Reach the BTCCO quantitative tools team for support, feature requests, and partnership inquiries.",
    url: "https://btcco.online/contact",
    siteName: "BTCCO",
    type: "website",
  },
};

export default function ContactPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact BTCCO Support & Editorial Team",
    "url": "https://btcco.online/contact",
    "description": "Official contact channels for BTCCO quantitative cryptocurrency tools platform.",
    "mainEntity": {
      "@type": "Organization",
      "name": "BTCCO",
      "url": "https://btcco.online",
      "logo": "https://btcco.online/icon-512.png",
      "founder": {
        "@type": "Person",
        "name": "Jawad JD",
        "jobTitle": "Lead Developer & Crypto Quantitative Analyst",
        "url": "https://btcco.online/about",
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "email": "support@btcco.online",
          "contactType": "customer support",
          "availableLanguage": ["English", "Spanish", "German", "French", "Arabic", "Chinese"],
        },
        {
          "@type": "ContactPoint",
          "email": "editorial@btcco.online",
          "contactType": "editorial inquiries",
        },
        {
          "@type": "ContactPoint",
          "email": "privacy@btcco.online",
          "contactType": "data protection officer",
        },
      ],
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
            <span style={{ color: "var(--foreground)" }}>Contact Us</span>
          </nav>

          {/* Header */}
          <div className="text-center mb-12">
            <span
              className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-widest inline-block mb-3"
              style={{ background: "rgba(247,147,26,0.15)", color: "var(--accent)" }}
            >
              We Are Here To Help
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3" style={{ color: "var(--foreground)" }}>
              Contact the BTCCO Team
            </h1>
            <p className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              Have feedback on a calculator, spotted a calculation discrepancy, or want to propose a new crypto tool? We actively read and respond to community messages.
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="rounded-2xl p-6 transition-all" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-3xl mb-3">🛠️</div>
              <h3 className="text-lg font-bold mb-1" style={{ color: "var(--foreground)" }}>General &amp; Technical Support</h3>
              <p className="text-xs mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
                Need help with a calculator, formula breakdown, or want to report an unexpected result?
              </p>
              <a
                href="mailto:support@btcco.online"
                className="text-sm font-semibold hover:underline inline-flex items-center gap-1"
                style={{ color: "var(--accent)" }}
              >
                support@btcco.online →
              </a>
            </div>

            <div className="rounded-2xl p-6 transition-all" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-3xl mb-3">✍️</div>
              <h3 className="text-lg font-bold mb-1" style={{ color: "var(--foreground)" }}>Editorial &amp; Algorithms</h3>
              <p className="text-xs mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
                Inquiries regarding our quantitative methodology, market indicators, or author Jawad JD.
              </p>
              <a
                href="mailto:editorial@btcco.online"
                className="text-sm font-semibold hover:underline inline-flex items-center gap-1"
                style={{ color: "var(--accent)" }}
              >
                editorial@btcco.online →
              </a>
            </div>

            <div className="rounded-2xl p-6 transition-all" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
              <div className="text-3xl mb-3">🔒</div>
              <h3 className="text-lg font-bold mb-1" style={{ color: "var(--foreground)" }}>Privacy &amp; Compliance</h3>
              <p className="text-xs mb-4 leading-relaxed" style={{ color: "var(--muted)" }}>
                Questions regarding our privacy policy, cookie disclosures, or GDPR/CCPA data inquiries.
              </p>
              <a
                href="mailto:privacy@btcco.online"
                className="text-sm font-semibold hover:underline inline-flex items-center gap-1"
                style={{ color: "var(--accent)" }}
              >
                privacy@btcco.online →
              </a>
            </div>
          </div>

          {/* Detailed Info & FAQ */}
          <div className="rounded-2xl p-8 mb-12" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
            <h2 className="text-xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
              Editorial &amp; Operational Standards
            </h2>

            <div className="space-y-6 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              <div>
                <h4 className="font-semibold text-base mb-1" style={{ color: "var(--foreground)" }}>
                  ⏱️ Response Time Commitment
                </h4>
                <p>
                  As an independent engineering team led by Jawad JD, we prioritize high-quality responses over automated generic bots. We review every community ticket and aim to reply within <strong style={{ color: "var(--foreground)" }}>24 to 48 business hours</strong>.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-base mb-1" style={{ color: "var(--foreground)" }}>
                  💡 Requesting a New Tool or Market Metric
                </h4>
                <p>
                  If there is a crypto calculation model, tax estimation formula, or market indicator you want us to build, email us with details of the mathematical model. All approved tools are built free for the global community.
                </p>
              </div>

              <div>
                <h4 className="font-semibold text-base mb-1" style={{ color: "var(--foreground)" }}>
                  🏢 Entity &amp; Founder Information
                </h4>
                <p>
                  BTCCO is founded and managed by <strong style={{ color: "var(--foreground)" }}>Jawad JD</strong>, a veteran software engineer and active cryptocurrency trader with 14 years of web and SEO experience. You can read more about our philosophy on our{" "}
                  <Link href="/about" className="hover:underline" style={{ color: "var(--accent)" }}>
                    About Us page
                  </Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

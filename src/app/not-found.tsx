import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 text-center">
      {/* Glow effect */}
      <div
        aria-hidden
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-[var(--accent)] opacity-[0.08] blur-[100px]"
      />

      <div className="relative z-10 max-w-lg mx-auto">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[var(--card)] border border-[var(--card-border)] mb-6 shadow-xl">
          <span className="text-4xl">₿</span>
        </div>

        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-3 text-[var(--foreground)]">
          404 — Block Not Found
        </h1>

        <p className="text-[var(--muted)] text-base mb-8 leading-relaxed">
          The transaction or page you are looking for has not been mined into this blockchain block. It might have been moved or doesn&apos;t exist.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <Link
            href="/"
            className="rounded-lg bg-[var(--accent)] px-6 py-3 font-semibold text-black transition-opacity hover:opacity-90"
          >
            ← Return to Home
          </Link>
          <Link
            href="/tools"
            className="rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-6 py-3 font-semibold text-[var(--foreground)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Explore 35+ Tools
          </Link>
        </div>

        {/* Quick Links */}
        <div className="border-t border-[var(--card-border)] pt-8">
          <p className="text-xs uppercase tracking-widest text-[var(--muted)] mb-4 font-semibold">
            Popular Calculators
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { name: "💰 Profit Calculator", href: "/tools/bitcoin-profit-calculator" },
              { name: "📅 DCA Simulator", href: "/tools/bitcoin-dca-calculator" },
              { name: "⚡ Satoshi Converter", href: "/tools/satoshi-converter" },
              { name: "😱 Fear & Greed", href: "/tools/fear-greed-index" },
              { name: "⏰ Halving Timer", href: "/tools/bitcoin-halving-countdown" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs px-3 py-1.5 rounded-full border border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

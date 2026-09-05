import type { Metadata } from "next";
import { getBTCPrice } from "@/lib/crypto";
import ToolsGridVi from "@/components/ToolsGridVi";
import AdBanner from "@/components/AdBanner";
import BTCPriceTicker from "@/components/BTCPriceTicker";
import BTCAnalysisDashboard from "@/components/BTCAnalysisDashboard";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BTCCO — Công Cụ & Máy Tính Bitcoin Miễn Phí, Chuyên Nghiệp",
  description:
    "Tính toán lợi nhuận ròng trừ phí sàn, mô phỏng tích lũy DCA, chuyển đổi Satoshi sang VND (đồng Việt Nam), máy tính đào Bitcoin và phân tích kỹ thuật.",
  alternates: {
    canonical: "https://btcco.online/vi",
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
      vi: "https://btcco.online/vi",
      ja: "https://btcco.online/ja",
      ko: "https://btcco.online/ko",
      zh: "https://btcco.online/zh",
      ar: "https://btcco.online/ar",
      "x-default": "https://btcco.online",
    },
  },
  openGraph: {
    title: "BTCCO — Công Cụ & Máy Tính Bitcoin Miễn Phí, Chuyên Nghiệp",
    description:
      "Máy tính Bitcoin miễn phí: tính lợi nhuận ròng sau phí sàn, mô phỏng DCA, chuyển đổi Satoshi sang VND và bộ chỉ báo thị trường trực tiếp.",
    url: "https://btcco.online/vi",
    siteName: "BTCCO",
    type: "website",
    locale: "vi_VN",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTCCO — Bộ Công Cụ & Máy Tính Bitcoin Chuyên Nghiệp",
    description:
      "Máy tính Bitcoin chuyên nghiệp: lợi nhuận ròng, mô phỏng DCA, chuyển đổi Satoshi sang VND.",
  },
};

export default async function HomePageVi() {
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
            <span>35+ Công Cụ Tiền Mã Hóa Miễn Phí Trực Tuyến</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-[var(--foreground)]">
            Công Cụ Miễn Phí{" "}
            <span
              className="bg-gradient-to-r from-[#f7931a] to-[#ffc043] bg-clip-text text-transparent"
            >
              Bitcoin
            </span>{" "}
            Cho Mọi Người
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg text-[var(--muted)]">
            Tính toán lợi nhuận chính xác sau khi trừ phí giao dịch sàn, mô phỏng chiến lược DCA, chuyển đổi Satoshi sang VND và phân tích thị trường với độ chuẩn xác toán học. Không cần đăng ký tài khoản.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/vi/cong-cu"
              className="rounded-xl px-5 py-2.5 text-sm font-semibold text-black transition-all hover:opacity-90 active:scale-95"
              style={{ backgroundColor: "var(--accent)" }}
            >
              Xem Tất Cả 35+ Công Cụ
            </Link>
            <Link
              href="/vi/cong-cu/may-tinh-loi-nhuan-bitcoin"
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition-all hover:border-[var(--accent)] active:scale-95"
            >
              Máy Tính Lợi Nhuận
            </Link>
          </div>
        </div>
      </section>

      {/* ── Live Ticker ───────────────────────────────────────── */}
      <BTCPriceTicker
        price={btcPrice}
        label="Giá Bitcoin Trực Tiếp"
        lang="vi"
      />

      {/* ── Top Ad ───────────────────────────────────────────── */}
      <div className="my-6 flex justify-center px-4">
        <AdBanner slot="top" />
      </div>

      {/* ── Analytics Dashboard ──────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-4 py-4 w-full">
        <BTCAnalysisDashboard lang="vi" />
      </div>

      {/* ── Tools Grid ───────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-4 py-10 w-full">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
              Danh Mục Công Cụ Tiền Mã Hóa
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Chọn máy tính hoặc bộ chuyển đổi để bắt đầu tính toán tài chính chuẩn xác
            </p>
          </div>
        </div>

        <ToolsGridVi />
      </section>

      {/* ── Bottom Ad ────────────────────────────────────────── */}
      <div className="my-8 flex justify-center px-4">
        <AdBanner slot="bottom" />
      </div>
    </div>
  );
}

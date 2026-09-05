const fs = require("fs");
const path = require("path");

const dirVi = "src/app/vi";
const dirViTools = "src/app/vi/cong-cu";
const dirViAbout = "src/app/vi/ve-chung-toi";
const dirViPrivacy = "src/app/vi/chinh-sach-bao-mat";
const dirViTerms = "src/app/vi/dieu-khoan-su-dung";

[dirVi, dirViTools, dirViAbout, dirViPrivacy, dirViTerms].forEach((d) => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

// 1. Home Page: src/app/vi/page.tsx
const homeVi = `import type { Metadata } from "next";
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
        <BTCAnalysisDashboard price={btcPrice} lang="vi" />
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
`;
fs.writeFileSync("src/app/vi/page.tsx", homeVi, "utf-8");

// 2. Tools Catalog: src/app/vi/cong-cu/page.tsx
const catalogVi = `import type { Metadata } from "next";
import ToolsGridVi from "@/components/ToolsGridVi";

export const metadata: Metadata = {
  title: "Tất Cả Công Cụ Bitcoin & Tiền Mã Hóa Miễn Phí | BTCCO",
  description:
    "Khám phá hơn 35 máy tính Bitcoin miễn phí: tính lợi nhuận ròng, mô phỏng tích lũy DCA, chuyển đổi Satoshi sang VND, ước tính lợi nhuận đào và phân tích kỹ thuật.",
  alternates: {
    canonical: "https://btcco.online/vi/cong-cu",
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
      vi: "https://btcco.online/vi/cong-cu",
      "x-default": "https://btcco.online/tools",
    },
  },
};

export default function ToolsCatalogPageVi() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
        Tất Cả Công Cụ Bitcoin & Tiền Mã Hóa
      </h1>
      <p className="mb-8" style={{ color: "var(--muted)" }}>
        35 máy tính chuyên nghiệp — 100% miễn phí, không cần đăng ký tài khoản.
      </p>
      <ToolsGridVi />
    </div>
  );
}
`;
fs.writeFileSync("src/app/vi/cong-cu/page.tsx", catalogVi, "utf-8");

// 3. About: src/app/vi/ve-chung-toi/page.tsx
const aboutVi = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Về Chúng Tôi — Công Cụ Bitcoin bởi Jawad JD | BTCCO",
  description:
    "Tìm hiểu câu chuyện phát triển BTCCO, nền tảng công cụ tiền mã hóa độc lập được xây dựng bởi Jawad JD — kỹ sư phần mềm, chuyên gia SEO 14 năm kinh nghiệm và nhà giao dịch crypto.",
  alternates: {
    canonical: "https://btcco.online/vi/ve-chung-toi",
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
      "x-default": "https://btcco.online/about",
    },
  },
  openGraph: {
    title: "Về Chúng Tôi — BTCCO",
    description: "Bộ công cụ Bitcoin chuyên nghiệp, được xây dựng bởi kỹ sư và nhà giao dịch dành cho nhà đầu tư coi trọng độ chuẩn xác.",
    type: "website",
    url: "https://btcco.online/vi/ve-chung-toi",
  },
};

export default function VeChungToiPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "Về Chúng Tôi — BTCCO",
    "url": "https://btcco.online/vi/ve-chung-toi",
    "author": {
      "@type": "Person",
      "name": "Jawad JD",
      "jobTitle": "Kỹ Sư Phần Mềm & Nhà Giao Dịch Crypto",
      "description": "Nhà phát triển độc lập và nhà đầu tư Bitcoin với hơn 14 năm kinh nghiệm trong kỹ thuật web và tối ưu hóa công cụ tìm kiếm (SEO).",
      "knowsAbout": ["Bitcoin", "Tiền mã hóa", "SEO", "Kỹ thuật Web", "Mô hình tài chính", "Giao dịch Crypto"],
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
        Về BTCCO và Người Sáng Lập
      </h1>
      <div className="rounded-xl p-6 mb-8" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
        <h2 className="text-xl font-semibold mb-3 text-[var(--accent)]">
          Jawad JD
        </h2>
        <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
          Nhà Sáng Lập, Kiến Trúc Sư Hệ Thống &amp; Nhà Giao Dịch Crypto
        </p>
        <p className="text-sm leading-relaxed mb-4 text-[var(--muted)]">
          Xin chào! Tôi là Jawad JD, kỹ sư web, chuyên gia tối ưu hóa tìm kiếm (SEO) với hơn 14 năm kinh nghiệm và là một nhà đầu tư Bitcoin tích cực.
        </p>
        <p className="text-sm leading-relaxed mb-4 text-[var(--muted)]">
          Tôi tạo ra <strong>BTCCO.online</strong> vì quá mệt mỏi với những trang công cụ chậm chạp, ngập tràn quảng cáo phiền toái, hiển thị sai số lợi nhuận và bỏ qua phí giao dịch thực tế của các sàn. BTCCO được xây dựng dựa trên tốc độ tối đa, sự minh bạch toán học và bảo mật tuyệt đối cho người dùng.
        </p>
        <p className="text-sm leading-relaxed text-[var(--muted)]">
          Mọi phép tính đều chạy 100% trên trình duyệt của bạn — thông tin số dư, giá vốn và quy mô giao dịch không bao giờ rời khỏi thiết bị của bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-2xl mb-2">⚡</div>
          <h3 className="font-semibold text-base mb-2 text-[var(--foreground)]">Không Rò Rỉ Dữ Liệu</h3>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Không cơ sở dữ liệu số dư người dùng. Tất cả các máy tính hoạt động hoàn toàn ở phía máy khách.
          </p>
        </div>
        <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-2xl mb-2">📐</div>
          <h3 className="font-semibold text-base mb-2 text-[var(--foreground)]">Độ Chính Xác Toán Học</h3>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Phí Maker/Taker thực tế, độ trượt giá và biểu phí biến động của blockchain thay vì ước tính sơ bộ.
          </p>
        </div>
        <div className="rounded-xl p-5" style={{ background: "var(--card)", border: "1px solid var(--card-border)" }}>
          <div className="text-2xl mb-2">🌍</div>
          <h3 className="font-semibold text-base mb-2 text-[var(--foreground)]">15 Ngôn Ngữ Bản Địa Hóa</h3>
          <p className="text-xs leading-relaxed text-[var(--muted)]">
            Liên kết tương hỗ đa chiều hoàn chỉnh, phục vụ cộng đồng tiền mã hóa toàn cầu bằng tiếng Việt tự nhiên.
          </p>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/vi/ve-chung-toi/page.tsx", aboutVi, "utf-8");

// 4. Privacy: src/app/vi/chinh-sach-bao-mat/page.tsx
const privacyVi = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chính Sách Bảo Mật | BTCCO",
  description: "Chính sách bảo mật của BTCCO: Chúng tôi không thu thập hoặc lưu trữ bất kỳ dữ liệu tài chính, địa chỉ ví hay lịch sử tính toán nào của bạn.",
  alternates: {
    canonical: "https://btcco.online/vi/chinh-sach-bao-mat",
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
      "x-default": "https://btcco.online/privacy",
    },
  },
};

export default function ChinhSachBaoMatPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Chính Sách Bảo Mật
      </h1>
      <div className="rounded-xl p-6 space-y-6 text-sm leading-relaxed" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
        <p><strong>Ngày có hiệu lực:</strong> Ngày 1 tháng 1 năm 2026</p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">1. Điều Khoản Chung</h2>
        <p>
          Nền tảng BTCCO (&ldquo;chúng tôi&rdquo; hoặc &ldquo;dịch vụ&rdquo;) cung cấp các công cụ và máy tính miễn phí cho Bitcoin và tài sản kỹ thuật số. Chúng tôi tuân thủ các tiêu chuẩn nghiêm ngặt nhất về tôn trọng quyền riêng tư của người dùng.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">2. Xử Lý Phía Trình Duyệt (Client-Side)</h2>
        <p>
          Tất cả các thông số đầu vào bạn nhập vào máy tính của chúng tôi (giá mua, quy mô giao dịch, số dư danh mục đầu tư, tỷ lệ đòn bẩy...) đều được xử lý cục bộ bằng JavaScript trong trình duyệt web của bạn. Không có bất kỳ dữ liệu tài chính nào được gửi hoặc lưu trữ trên máy chủ của chúng tôi.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">3. Cookie &amp; Phân Tích Kỹ Thuật</h2>
        <p>
          Chúng tôi có thể sử dụng cookie kỹ thuật tiêu chuẩn để lưu tùy chọn ngôn ngữ giao diện hoặc cài đặt hiển thị của bạn, cùng với các số liệu phân tích ẩn danh để tối ưu hóa hiệu suất trang web.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">4. Kết Nối API Bên Thứ Ba</h2>
        <p>
          Để cung cấp giá Bitcoin trực tiếp và mức phí mạng đề xuất, trang web gửi yêu cầu trực tiếp đến các API công khai của các đơn vị tổng hợp dữ liệu (như CoinGecko, Mempool.space). Các yêu cầu này hoàn toàn không chứa bất kỳ dữ liệu cá nhân nào.
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/vi/chinh-sach-bao-mat/page.tsx", privacyVi, "utf-8");

// 5. Terms: src/app/vi/dieu-khoan-su-dung/page.tsx
const termsVi = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Điều Khoản Sử Dụng | BTCCO",
  description: "Điều khoản sử dụng các công cụ tài chính và máy tính Bitcoin miễn phí trên nền tảng BTCCO.",
  alternates: {
    canonical: "https://btcco.online/vi/dieu-khoan-su-dung",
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
      "x-default": "https://btcco.online/terms",
    },
  },
};

export default function DieuKhoanSuDungPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6" style={{ color: "var(--foreground)" }}>
        Điều Khoản Sử Dụng
      </h1>
      <div className="rounded-xl p-6 space-y-6 text-sm leading-relaxed" style={{ background: "var(--card)", border: "1px solid var(--card-border)", color: "var(--muted)" }}>
        <p><strong>Cập nhật lần cuối:</strong> Ngày 1 tháng 1 năm 2026</p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">1. Tuyên Bố Miễn Trừ Trách Nhiệm Tài Chính</h2>
        <p>
          Tất cả thông tin, máy tính, bộ chuyển đổi và mô hình phân tích trên nền tảng BTCCO được cung cấp chỉ nhằm mục đích giáo dục và tham khảo. Không có nội dung nào được coi là lời khuyên tài chính, pháp lý, thuế hoặc đầu tư.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">2. Rủi Ro Giao Dịch Tiền Mã Hóa</h2>
        <p>
          Giao dịch Bitcoin và tài sản kỹ thuật số có mức độ rủi ro tài chính cao. Giá tiền mã hóa có biến động rất lớn và giao dịch đòn bẩy phái sinh có thể dẫn đến việc mất toàn bộ số vốn ký quỹ của bạn trong thời gian rất ngắn.
        </p>

        <h2 className="text-lg font-semibold text-[var(--foreground)]">3. Tính Chính Xác Của Công Cụ</h2>
        <p>
          Mặc dù chúng tôi luôn nỗ lực để đảm bảo tính chuẩn xác tối đa của các công thức và thuật toán tính toán, dịch vụ được cung cấp trên cơ sở &ldquo;nguyên trạng&rdquo; (as is) mà không có bất kỳ sự bảo đảm nào. Người dùng luôn phải tự chịu trách nhiệm nghiên cứu và kiểm chứng độc lập (DYOR).
        </p>
      </div>
    </div>
  );
}
`;
fs.writeFileSync("src/app/vi/dieu-khoan-su-dung/page.tsx", termsVi, "utf-8");

console.log("Successfully created all 5 Vietnamese core pages!");

import type { Metadata } from "next";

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
      ja: "https://btcco.online/ja/watashitachi-ni-tsuite",
      ko: "https://btcco.online/ko/hoesa-sogae",
      zh: "https://btcco.online/zh/guanyu-women",
      ar: "https://btcco.online/ar/man-nahnu",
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

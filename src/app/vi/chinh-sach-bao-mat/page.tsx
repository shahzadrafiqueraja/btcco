import type { Metadata } from "next";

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
      ja: "https://btcco.online/ja/puraibasi-porisi",
      ko: "https://btcco.online/ko/gaein-jeongbo-cheori-bangchim",
      zh: "https://btcco.online/zh/yinsi-zhengce",
      ar: "https://btcco.online/ar/siyasat-al-khususiyah",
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

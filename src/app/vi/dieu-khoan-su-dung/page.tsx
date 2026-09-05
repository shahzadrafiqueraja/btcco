import type { Metadata } from "next";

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
      ja: "https://btcco.online/ja/riyou-kiyaku",
      ko: "https://btcco.online/ko/iyong-yakgwan",
      zh: "https://btcco.online/zh/fuwu-tiaokuan",
      ar: "https://btcco.online/ar/shurut-al-khidmah",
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

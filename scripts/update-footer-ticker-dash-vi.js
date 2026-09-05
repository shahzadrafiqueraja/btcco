const fs = require("fs");

// 1. Update Footer.tsx
let footer = fs.readFileSync("src/components/Footer.tsx", "utf-8");

const topToolsViStr = `const topToolsVi = [
  { slug: "may-tinh-loi-nhuan-bitcoin", icon: "💰", name: "Máy Tính Lợi Nhuận Bitcoin" },
  { slug: "may-tinh-dca-bitcoin", icon: "📅", name: "Máy Tính DCA Bitcoin" },
  { slug: "bo-chuyen-doi-satoshi-sang-vnd", icon: "₿", name: "Bộ Chuyển Đổi Satoshi sang VND" },
  { slug: "chi-so-so-hai-va-tham-lam-bitcoin", icon: "😱", name: "Chỉ Số Sợ Hãi & Tham Lam" },
  { slug: "dem-nguoc-bitcoin-halving", icon: "⏰", name: "Đếm Ngược Bitcoin Halving" },
  { slug: "may-tinh-loi-nhuan-dao-bitcoin", icon: "⛏️", name: "Máy Tính Đào Bitcoin" },
];\n\n`;

if (!footer.includes("topToolsVi")) {
  footer = footer.replace("const topToolsUk = [", topToolsViStr + "const topToolsUk = [");

  footer = footer.replace(
    'const isUk = pathname.startsWith("/uk");',
    'const isUk = pathname.startsWith("/uk");\n  const isVi = pathname.startsWith("/vi");'
  );

  footer = footer.replace(
    'const homeHref = isUk ? "/uk"',
    'const homeHref = isVi ? "/vi" : isUk ? "/uk"'
  );

  footer = footer.replace(
    'const tagline = isUk',
    'const tagline = isVi\n    ? "Công cụ tính toán và phân tích Bitcoin chuyên nghiệp miễn phí cho mọi người"\n    : isUk'
  );

  footer = footer.replace(
    'const toolsHeading = isUk ? "ІНСТРУМЕНТИ"',
    'const toolsHeading = isVi ? "CÔNG CỤ" : isUk ? "ІНСТРУМЕНТИ"'
  );

  footer = footer.replace(
    'const companyHeading = isUk ? "КОМПАНІЯ"',
    'const companyHeading = isVi ? "CÔNG TY" : isUk ? "КОМПАНІЯ"'
  );

  footer = footer.replace(
    'const disclaimerHeading = isUk ? "ВІДМОВА ВІД ВІДПОВІДАЛЬНОСТІ"',
    'const disclaimerHeading = isVi ? "TUYÊN BỐ PHÁP LÝ" : isUk ? "ВІДМОВА ВІД ВІДПОВІДАЛЬНОСТІ"'
  );

  const viCompanyLinks = `  const companyLinks = isVi
    ? [
        { label: "Về chúng tôi", href: "/vi/ve-chung-toi" },
        { label: "Chính sách bảo mật", href: "/vi/chinh-sach-bao-mat" },
        { label: "Điều khoản sử dụng", href: "/vi/dieu-khoan-su-dung" },
      ]
    : isUk`;

  footer = footer.replace('  const companyLinks = isUk', viCompanyLinks);

  footer = footer.replace(
    'isUk ? topToolsUk :',
    'isVi ? topToolsVi : isUk ? topToolsUk :'
  );

  footer = footer.replace(
    'isUk ? "/uk/instrumenty" :',
    'isVi ? "/vi/cong-cu" : isUk ? "/uk/instrumenty" :'
  );

  footer = footer.replace(
    'isUk ? "Всі 35+ інструментів →" :',
    'isVi ? "Xem tất cả 35+ công cụ →" : isUk ? "Всі 35+ інструментів →" :'
  );

  footer = footer.replace(
    'isUk ? "© 2026 BTCCO.online — Усі права захищені."',
    'isVi ? "© 2026 BTCCO.online — Bảo lưu mọi quyền." : isUk ? "© 2026 BTCCO.online — Усі права захищені."'
  );

  footer = footer.replace(
    '{isUk ? "Не є фінансовою порадою"',
    '{isVi ? "Không phải lời khuyên tài chính" : isUk ? "Не є фінансовою порадою"'
  );

  fs.writeFileSync("src/components/Footer.tsx", footer, "utf-8");
  console.log("Updated Footer.tsx for Vietnamese!");
}

// 2. Update BTCPriceTicker.tsx
let ticker = fs.readFileSync("src/components/BTCPriceTicker.tsx", "utf-8");
if (!ticker.includes('lang === "vi"')) {
  ticker = ticker.replace(
    '{lang === "uk" ? "Онлайн · Кеш 1 хв"',
    '{lang === "vi" ? "Trực tiếp · Cache 1 phút" : lang === "uk" ? "Онлайн · Кеш 1 хв"'
  );
  fs.writeFileSync("src/components/BTCPriceTicker.tsx", ticker, "utf-8");
  console.log("Updated BTCPriceTicker.tsx for Vietnamese!");
}

// 3. Update BTCAnalysisDashboard.tsx
let dash = fs.readFileSync("src/components/BTCAnalysisDashboard.tsx", "utf-8");
if (!dash.includes("isVi")) {
  dash = dash.replace(
    'const isUk = lang === "uk" || pathname?.startsWith("/uk");',
    'const isUk = lang === "uk" || pathname?.startsWith("/uk");\n  const isVi = lang === "vi" || pathname?.startsWith("/vi");'
  );

  dash = dash.replace(
    'isUk\n        ? (score >= 3 ? "АКТИВНО КУПУВАТИ" : score >= 1 ? "КУПУВАТИ" : score <= -3 ? "АКТИВНО ПРОДАВАТИ" : score <= -1 ? "ПРОДАВАТИ" : "НЕЙТРАЛЬНО")',
    'isVi\n        ? (score >= 3 ? "MUA MẠNH" : score >= 1 ? "MUA" : score <= -3 ? "BÁN MẠNH" : score <= -1 ? "BÁN" : "TRUNG LẬP")\n        : isUk\n        ? (score >= 3 ? "АКТИВНО КУПУВАТИ" : score >= 1 ? "КУПУВАТИ" : score <= -3 ? "АКТИВНО ПРОДАВАТИ" : score <= -1 ? "ПРОДАВАТИ" : "НЕЙТРАЛЬНО")'
  );

  dash = dash.replace(
    'isUk ? "uk-UA" :',
    'isVi ? "vi-VN" : isUk ? "uk-UA" :'
  );

  dash = dash.replace(
    '{isUk ? "Загальний ринковий сигнал"',
    '{isVi ? "Tín hiệu thị trường tổng thể" : isUk ? "Загальний ринковий сигнал"'
  );

  dash = dash.replace(
    '{isUk ? "На основі технічного аналізу та ринкових настроїв"',
    '{isVi ? "Dựa trên phân tích kỹ thuật và tâm lý thị trường" : isUk ? "На основі технічного аналізу та ринкових настроїв"'
  );

  dash = dash.replace(
    '{isUk ? "Індекс страху та жадібності"',
    '{isVi ? "Chỉ số sợ hãi & tham lam" : isUk ? "Індекс страху та жадібності"'
  );

  fs.writeFileSync("src/components/BTCAnalysisDashboard.tsx", dash, "utf-8");
  console.log("Updated BTCAnalysisDashboard.tsx for Vietnamese!");
}

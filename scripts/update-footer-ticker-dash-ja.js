const fs = require("fs");

// 1. Update Footer.tsx
let footer = fs.readFileSync("src/components/Footer.tsx", "utf-8");

const topToolsJaStr = `const topToolsJa = [
  { slug: "bitcoin-rieki-keisanki", icon: "💰", name: "ビットコイン利益計算機" },
  { slug: "bitcoin-tsumitate-dca-keisanki", icon: "📅", name: "ビットコインDCA積立計算機" },
  { slug: "satoshi-jpy-hankan-keisanki", icon: "₿", name: "Satoshi・日本円（JPY）換算機" },
  { slug: "bitcoin-kyoufu-gouyoku-shisuu", icon: "😱", name: "恐怖＆強欲指数（Fear & Greed）" },
  { slug: "bitcoin-hanngennki-kauntodaun", icon: "⏰", name: "半減期カウントダウン" },
  { slug: "bitcoin-mainingu-shuueki-keisanki", icon: "⛏️", name: "マイニング収益計算機" },
];\n\n`;

if (!footer.includes("topToolsJa")) {
  footer = footer.replace("const topToolsVi = [", topToolsJaStr + "const topToolsVi = [");

  footer = footer.replace(
    'const isVi = pathname.startsWith("/vi");',
    'const isVi = pathname.startsWith("/vi");\n  const isJa = pathname.startsWith("/ja");'
  );

  footer = footer.replace(
    'const homeHref = isVi ? "/vi"',
    'const homeHref = isJa ? "/ja" : isVi ? "/vi"'
  );

  footer = footer.replace(
    'const tagline = isVi',
    'const tagline = isJa\n    ? "世界中の暗号資産投資家のための完全無料ビットコイン計算機＆市場分析ツール"\n    : isVi'
  );

  footer = footer.replace(
    'const toolsHeading = isVi ? "CÔNG CỤ"',
    'const toolsHeading = isJa ? "ツール" : isVi ? "CÔNG CỤ"'
  );

  footer = footer.replace(
    'const companyHeading = isVi ? "CÔNG TY"',
    'const companyHeading = isJa ? "企業情報" : isVi ? "CÔNG TY"'
  );

  footer = footer.replace(
    'const disclaimerHeading = isVi ? "TUYÊN BỐ PHÁP LÝ"',
    'const disclaimerHeading = isJa ? "免責事項" : isVi ? "TUYÊN BỐ PHÁP LÝ"'
  );

  const jaCompanyLinks = `  const companyLinks = isJa
    ? [
        { label: "会社概要", href: "/ja/watashitachi-ni-tsuite" },
        { label: "プライバシーポリシー", href: "/ja/puraibasi-porisi" },
        { label: "利用規約", href: "/ja/riyou-kiyaku" },
      ]
    : isVi`;

  footer = footer.replace('  const companyLinks = isVi', jaCompanyLinks);

  footer = footer.replace(
    'isVi ? topToolsVi :',
    'isJa ? topToolsJa : isVi ? topToolsVi :'
  );

  footer = footer.replace(
    'isVi ? "/vi/cong-cu" :',
    'isJa ? "/ja/tsuru" : isVi ? "/vi/cong-cu" :'
  );

  footer = footer.replace(
    'isVi ? "Xem tất cả 35+ công cụ →" :',
    'isJa ? "全35+ツールをすべて見る →" : isVi ? "Xem tất cả 35+ công cụ →" :'
  );

  footer = footer.replace(
    'isVi ? "© 2026 BTCCO.online — Bảo lưu mọi quyền."',
    'isJa ? "© 2026 BTCCO.online — 無断転載を禁じます。" : isVi ? "© 2026 BTCCO.online — Bảo lưu mọi quyền."'
  );

  footer = footer.replace(
    '{isVi ? "Không phải lời khuyên tài chính"',
    '{isJa ? "投資助言ではありません" : isVi ? "Không phải lời khuyên tài chính"'
  );

  fs.writeFileSync("src/components/Footer.tsx", footer, "utf-8");
  console.log("Updated Footer.tsx for Japanese!");
}

// 2. Update BTCPriceTicker.tsx
let ticker = fs.readFileSync("src/components/BTCPriceTicker.tsx", "utf-8");
if (!ticker.includes('lang === "ja"')) {
  ticker = ticker.replace(
    '{lang === "vi" ? "Trực tiếp · Cache 1 phút"',
    '{lang === "ja" ? "リアルタイム · キャッシュ1分" : lang === "vi" ? "Trực tiếp · Cache 1 phút"'
  );
  fs.writeFileSync("src/components/BTCPriceTicker.tsx", ticker, "utf-8");
  console.log("Updated BTCPriceTicker.tsx for Japanese!");
}

// 3. Update BTCAnalysisDashboard.tsx
let dash = fs.readFileSync("src/components/BTCAnalysisDashboard.tsx", "utf-8");
if (!dash.includes("isJa")) {
  dash = dash.replace(
    'const isVi = lang === "vi" || pathname?.startsWith("/vi");',
    'const isVi = lang === "vi" || pathname?.startsWith("/vi");\n  const isJa = lang === "ja" || pathname?.startsWith("/ja");'
  );

  dash = dash.replace(
    'isVi\n        ? (score >= 3 ? "MUA MẠNH" : score >= 1 ? "MUA" : score <= -3 ? "BÁN MẠNH" : score <= -1 ? "BÁN" : "TRUNG LẬP")',
    'isJa\n        ? (score >= 3 ? "強い買い" : score >= 1 ? "買い" : score <= -3 ? "強い売り" : score <= -1 ? "売り" : "中立")\n        : isVi\n        ? (score >= 3 ? "MUA MẠNH" : score >= 1 ? "MUA" : score <= -3 ? "BÁN MẠNH" : score <= -1 ? "BÁN" : "TRUNG LẬP")'
  );

  dash = dash.replace(
    'isVi ? "vi-VN" :',
    'isJa ? "ja-JP" : isVi ? "vi-VN" :'
  );

  dash = dash.replace(
    '{isVi ? "Tín hiệu thị trường tổng thể"',
    '{isJa ? "総合市場シグナル" : isVi ? "Tín hiệu thị trường tổng thể"'
  );

  dash = dash.replace(
    '{isVi ? "Dựa trên phân tích kỹ thuật và tâm lý thị trường"',
    '{isJa ? "テクニカル分析および市場心理データに基づく判定" : isVi ? "Dựa trên phân tích kỹ thuật và tâm lý thị trường"'
  );

  dash = dash.replace(
    '{isVi ? "Chỉ số sợ hãi & tham lam"',
    '{isJa ? "恐怖＆強欲指数" : isVi ? "Chỉ số sợ hãi & tham lam"'
  );

  fs.writeFileSync("src/components/BTCAnalysisDashboard.tsx", dash, "utf-8");
  console.log("Updated BTCAnalysisDashboard.tsx for Japanese!");
}

const fs = require("fs");

const viData = {
  "bitcoin-profit-calculator": { viSlug: "may-tinh-loi-nhuan-bitcoin", nameVi: "Máy Tính Lợi Nhuận Bitcoin", descVi: "Tính toán lợi nhuận ròng, lỗ lãi (PnL) và tỷ suất hoàn vốn (ROI) giao dịch Bitcoin sau khi trừ toàn bộ phí sàn." },
  "bitcoin-dca-calculator": { viSlug: "may-tinh-dca-bitcoin", nameVi: "Máy Tính DCA Bitcoin", descVi: "Mô phỏng chiến lược tích lũy định kỳ (Dollar Cost Averaging - DCA) Bitcoin dựa trên dữ liệu giá lịch sử thực tế." },
  "satoshi-converter": { viSlug: "bo-chuyen-doi-satoshi-sang-vnd", nameVi: "Bộ Chuyển Đổi Satoshi sang VND", descVi: "Chuyển đổi tức thì giữa Satoshi, Bitcoin, USD và Việt Nam Đồng (VND) theo tỷ giá thời gian thực." },
  "fear-greed-index": { viSlug: "chi-so-so-hai-va-tham-lam-bitcoin", nameVi: "Chỉ Số Sợ Hãi & Tham Lam Bitcoin", descVi: "Theo dõi tâm lý thị trường tiền mã hóa hàng ngày với biểu đồ lịch sử 30 ngày và tín hiệu gom hàng khi cực kỳ sợ hãi." },
  "bitcoin-halving-countdown": { viSlug: "dem-nguoc-bitcoin-halving", nameVi: "Đếm Ngược Bitcoin Halving", descVi: "Đồng hồ đếm ngược trực tiếp đến đợt Bitcoin Halving lần thứ 5 vào năm 2028 với số khối còn lại và phần thưởng khối." },
  "mining-profitability-calculator": { viSlug: "may-tinh-loi-nhuan-dao-bitcoin", nameVi: "Máy Tính Lợi Nhuận Đào Bitcoin", descVi: "Tính toán doanh thu và lợi nhuận ròng của máy đào ASIC dựa trên hashrate, điện năng tiêu thụ và giá điện." },
  "crypto-roi-calculator": { viSlug: "may-tinh-roi-crypto", nameVi: "Máy Tính ROI Crypto", descVi: "Tính toán tỷ suất lợi nhuận đầu tư (ROI), lợi nhuận ròng sau phí và hệ số nhân vốn cho các giao dịch crypto." },
  "crypto-tax-estimator": { viSlug: "may-tinh-thue-crypto", nameVi: "Máy Tính Thuế Crypto", descVi: "Ước tính nghĩa vụ thuế thu nhập từ các giao dịch mua bán và chuyển nhượng tài sản tiền mã hóa." },
  "crypto-liquidation-calculator": { viSlug: "may-tinh-gia-thanh-ly-crypto", nameVi: "Máy Tính Giá Thanh Lý Crypto", descVi: "Tính toán chính xác mức giá thanh lý và khoảng cách an toàn cho các lệnh Long và Short đòn bẩy trên sàn phái sinh." },
  "what-if-i-bought-bitcoin": { viSlug: "neu-toi-mua-bitcoin-som-hon", nameVi: "Nếu Tôi Đã Mua Bitcoin Sớm Hơn?", descVi: "Khám phá số tiền của bạn sẽ trị giá bao nhiêu hôm nay nếu bạn đầu tư vào Bitcoin trong quá khứ từ 2011 đến 2024." },
  "crypto-leverage-pnl-calculator": { viSlug: "may-tinh-don-bay-va-pnl-crypto", nameVi: "Máy Tính Đòn Bẩy & PnL Crypto", descVi: "Tính toán lợi nhuận tiềm năng, tỷ lệ ký quỹ và mức rủi ro tối đa cho các hợp đồng tương lai với đòn bẩy 2x–125x." },
  "bitcoin-cagr-calculator": { viSlug: "may-tinh-cagr-bitcoin", nameVi: "Máy Tính CAGR Bitcoin", descVi: "Đo lường tốc độ tăng trưởng kép hàng năm (CAGR) của Bitcoin và so sánh với vàng, S&P 500 và bất động sản." },
  "bitcoin-future-value-calculator": { viSlug: "may-tinh-gia-tri-tuong-lai-bitcoin", nameVi: "Máy Tính Giá Trị Tương Lai Bitcoin", descVi: "Dự phóng giá trị tài sản Bitcoin của bạn sau 5, 10 hoặc 20 năm dựa trên các kịch bản tăng trưởng hàng năm." },
  "crypto-portfolio-calculator": { viSlug: "may-tinh-danh-muc-crypto", nameVi: "Máy Tính Danh Mục Đầu Tư Crypto", descVi: "Theo dõi tỷ trọng phân bổ tài sản, giá mua trung bình và tổng lợi nhuận chưa thực hiện mà không cần kết nối ví." },
  "bitcoin-currency-converter": { viSlug: "bo-chuyen-doi-ty-gia-bitcoin-sang-vnd", nameVi: "Bộ Chuyển Đổi Tỷ Giá Bitcoin sang VND", descVi: "Chuyển đổi Bitcoin sang Việt Nam Đồng (VND), USD và EUR theo tỷ giá thị trường thời gian thực." },
  "crypto-unit-converter": { viSlug: "bo-chuyen-doi-don-vi-bitcoin", nameVi: "Bộ Chuyển Đổi Đơn Vị Bitcoin", descVi: "Chuyển đổi tức thì tất cả đơn vị Bitcoin: 1 BTC = 1.000 mBTC = 1.000.000 Bits = 100.000.000 Satoshi." },
  "hash-rate-converter": { viSlug: "bo-chuyen-doi-hashrate-dao-coin", nameVi: "Bộ Chuyển Đổi Hashrate Đào Coin", descVi: "Chuyển đổi công suất tính toán đào coin giữa H/s, KH/s, MH/s, GH/s, TH/s, PH/s và EH/s." },
  "bitcoin-fee-estimator": { viSlug: "may-tinh-phi-giao-dich-bitcoin", nameVi: "Máy Tính Phí Giao Dịch Mạng Bitcoin", descVi: "Ước tính phí giao dịch Bitcoin theo sat/vB và USD trực tiếp từ Mempool cho tốc độ nhanh, chuẩn hoặc tiết kiệm." },
  "bitcoin-address-validator": { viSlug: "kiem-tra-dia-chi-vi-bitcoin", nameVi: "Kiểm Tra Địa Chỉ Ví Bitcoin", descVi: "Công cụ xác thực định dạng địa chỉ ví Bitcoin: Legacy (1...), SegWit (3...), Native SegWit (bc1q...) và Taproot (bc1p...)." },
  "bitcoin-rainbow-chart": { viSlug: "bieu-do-cau-vong-bitcoin-rainbow-chart", nameVi: "Biểu Đồ Cầu Vồng Bitcoin (Rainbow Chart)", descVi: "Biểu đồ hồi quy logarit cầu vồng (Rainbow Chart) đánh giá các chu kỳ thị trường dài hạn của Bitcoin." },
  "bitcoin-ath-calculator": { viSlug: "may-tinh-dinh-ath-bitcoin", nameVi: "Máy Tính Đỉnh Lịch Sử (ATH) Bitcoin", descVi: "Tính toán phần trăm sụt giảm từ đỉnh cao nhất mọi thời đại (ATH) và tỷ lệ phục hồi cần thiết để lập đỉnh mới." },
  "bitcoin-inflation-calculator": { viSlug: "may-tinh-lam-phat-bitcoin", nameVi: "Máy Tính Lạm Phát & Sức Mua Bitcoin", descVi: "So sánh mô hình giảm phát theo thuật toán của Bitcoin với sự suy giảm sức mua của các đồng tiền pháp định." },
  "bitcoin-millionaire-calculator": { viSlug: "may-tinh-trieu-phu-bitcoin", nameVi: "Máy Tính Triệu Phú Bitcoin", descVi: "Khám phá bạn cần tích lũy bao nhiêu BTC để trở thành triệu phú tiền tệ tại các mốc giá mục tiêu trong tương lai." },
  "bitcoin-sats-goal-calculator": { viSlug: "may-tinh-muc-tieu-tich-luy-satoshi", nameVi: "Máy Tính Mục Tiêu Tích Lũy Satoshi", descVi: "Lập kế hoạch mua sắm tích lũy satoshi đều đặn (Stacking Sats) để đạt mốc 1 triệu, 10 triệu sat hoặc 1 BTC." },
  "crypto-average-down-calculator": { viSlug: "may-tinh-trung-binh-gia-crypto", nameVi: "Máy Tính Trung Bình Giá Crypto (DCA Down)", descVi: "Tính toán mức giá vào lệnh trung bình mới và điểm hòa vốn sau khi mua thêm khi thị trường điều chỉnh giảm." },
  "crypto-position-size-calculator": { viSlug: "may-tinh-kich-thuoc-vi-the-va-rui-ro", nameVi: "Máy Tính Kích Thước Vị Thế & Quản Trị Rủi Ro", descVi: "Tính toán khối lượng giao dịch chuẩn xác dựa trên số vốn, tỷ lệ rủi ro cho phép (1–2%) và khoảng cách cắt lỗ." },
  "crypto-profit-target-calculator": { viSlug: "may-tinh-muc-tieu-chot-loi-take-profit", nameVi: "Máy Tính Mục Tiêu Chốt Lời (Take Profit)", descVi: "Thiết lập các mức chốt lời nhiều bậc (thang chốt lời) và tính toán mức giá bán bình quân cùng tổng lợi nhuận." },
  "crypto-exchange-fee-calculator": { viSlug: "so-sanh-phi-giao-dich-san-crypto", nameVi: "So Sánh Phí Giao Dịch Sàn Crypto", descVi: "So sánh biểu phí Maker và Taker của các sàn giao dịch lớn: Binance, OKX, Bybit, KuCoin, Gate.io." },
  "bitcoin-stock-to-flow": { viSlug: "mo-hinh-stock-to-flow-bitcoin", nameVi: "Mô Hình Stock-to-Flow (S2F) Bitcoin", descVi: "Đánh giá mô hình khan hiếm Stock-to-Flow của PlanB và các dự phóng định giá dài hạn của Bitcoin." },
  "crypto-staking-calculator": { viSlug: "may-tinh-lai-suat-staking-crypto", nameVi: "Máy Tính Lãi Suất Staking Crypto (APY/APR)", descVi: "Tính toán phần thưởng staking tiền mã hóa với lãi kép (APY), tần suất tái đầu tư và phí của validator." },
  "bitcoin-atm-fee-calculator": { viSlug: "may-tinh-phi-cay-atm-bitcoin", nameVi: "Máy Tính Phí Cây ATM Bitcoin", descVi: "Tính toán các khoản phí ẩn và chênh lệch tỷ giá khi mua hoặc bán Bitcoin tại các cây ATM vật lý." },
  "bitcoin-bear-market-calculator": { viSlug: "may-tinh-day-thi-truong-gau-bitcoin", nameVi: "Máy Tính Đáy Thị Trường Gấu Bitcoin", descVi: "Phân tích độ sâu của các đợt downtrend lịch sử (-84%, -77%) để ước tính các vùng hỗ trợ và tạo đáy tiềm năng." },
  "bitcoin-halving-price-calculator": { viSlug: "may-tinh-gia-sau-bitcoin-halving", nameVi: "Máy Tính Giá Sau Bitcoin Halving", descVi: "Dự phóng mức tăng trưởng giá Bitcoin sau 6, 12 và 18 tháng dựa trên các hệ số nhân của các chu kỳ halving trước." },
  "bitcoin-wealth-percentile": { viSlug: "may-tinh-xep-hang-giau-co-bitcoin", nameVi: "Máy Tính Thứ Hạng Giàu Có Bitcoin (Percentile)", descVi: "Nhập số lượng coin của bạn để khám phá thứ hạng của bạn trong cộng đồng sở hữu Bitcoin toàn cầu theo dữ liệu on-chain." },
  "bitcoin-retirement-calculator": { viSlug: "may-tinh-nghi-huu-va-fire-voi-bitcoin", nameVi: "Máy Tính Nghỉ Hưu & Tự Do Tài Chính (FIRE) với Bitcoin", descVi: "Tính toán số lượng Bitcoin cần thiết để đạt độc lập tài chính và nghỉ hưu sớm theo quy tắc rút tiền an toàn 4%." }
};

let content = fs.readFileSync("src/lib/slug-map.ts", "utf-8");

// 1. Add viSlug, nameVi, descVi, categoryVi to ToolSlugMapping interface
content = content.replace(
  "  ukSlug: string;\n",
  "  ukSlug: string;\n  viSlug: string;\n"
);
content = content.replace(
  "  nameUk: string;\n",
  "  nameUk: string;\n  nameVi: string;\n"
);
content = content.replace(
  "  descUk: string;\n",
  "  descUk: string;\n  descVi: string;\n"
);
content = content.replace(
  '  categoryUk: "Калькулятори" | "Ринок" | "Конвертери" | "Технічні";\n',
  '  categoryUk: "Калькулятори" | "Ринок" | "Конвертери" | "Технічні";\n  categoryVi: "Máy tính" | "Thị trường" | "Bộ chuyển đổi" | "Kỹ thuật";\n'
);

// 2. Add vi fields to each item in SLUG_MAP
const catViMap = {
  calculators: "Máy tính",
  market: "Thị trường",
  converters: "Bộ chuyển đổi",
  technical: "Kỹ thuật"
};

for (const [enSlug, data] of Object.entries(viData)) {
  const marker = `enSlug: "${enSlug}",`;
  const idx = content.indexOf(marker);
  if (idx === -1) {
    console.error(`Could not find marker for ${enSlug}`);
    continue;
  }

  const nextMarker = content.indexOf("enSlug:", idx + marker.length);
  const itemSnippet = content.substring(idx, nextMarker !== -1 ? nextMarker : idx + 4000);

  const ukSlugMatch = itemSnippet.match(/ukSlug: "[^"]+",\n/);
  if (ukSlugMatch) {
    content = content.replace(
      ukSlugMatch[0],
      `${ukSlugMatch[0]}    viSlug: "${data.viSlug}",\n`
    );
  }

  const nameUkMatch = itemSnippet.match(/nameUk: "[^"]+",\n/);
  if (nameUkMatch) {
    content = content.replace(
      nameUkMatch[0],
      `${nameUkMatch[0]}    nameVi: "${data.nameVi}",\n`
    );
  }

  const descUkMatch = itemSnippet.match(/descUk: "[^"]+",\n/);
  if (descUkMatch) {
    content = content.replace(
      descUkMatch[0],
      `${descUkMatch[0]}    descVi: "${data.descVi}",\n`
    );
  }

  const catUkMatch = itemSnippet.match(/categoryUk: "[^"]+",\n/);
  if (catUkMatch) {
    const origCatMatch = itemSnippet.match(/category: "(calculators|market|converters|technical)"/);
    const catVi = catViMap[origCatMatch ? origCatMatch[1] : "calculators"];
    content = content.replace(
      catUkMatch[0],
      `${catUkMatch[0]}    categoryVi: "${catVi}",\n`
    );
  }
}

// 3. Add getMappingByViSlug and 15-way helpers
const langs = [
  { code: "en", base: "/tools", slugKey: "enSlug" },
  { code: "es", base: "/es/herramientas", slugKey: "esSlug" },
  { code: "de", base: "/de/werkzeuge", slugKey: "deSlug" },
  { code: "fr", base: "/fr/outils", slugKey: "frSlug" },
  { code: "pt", base: "/pt/ferramentas", slugKey: "ptSlug" },
  { code: "it", base: "/it/strumenti", slugKey: "itSlug" },
  { code: "nl", base: "/nl/tools", slugKey: "nlSlug" },
  { code: "pl", base: "/pl/narzedzia", slugKey: "plSlug" },
  { code: "tr", base: "/tr/araclar", slugKey: "trSlug" },
  { code: "sv", base: "/sv/verktyg", slugKey: "svSlug" },
  { code: "ro", base: "/ro/instrumente", slugKey: "roSlug" },
  { code: "id", base: "/id/alat", slugKey: "idSlug" },
  { code: "ru", base: "/ru/instrumenty", slugKey: "ruSlug" },
  { code: "uk", base: "/uk/instrumenty", slugKey: "ukSlug" }
];

let helpersCode = `
export function getMappingByViSlug(viSlug: string): ToolSlugMapping | undefined {
  return SLUG_MAP.find((m) => m.viSlug === viSlug);
}
`;

for (const lang of langs) {
  const capitalized = lang.code.charAt(0).toUpperCase() + lang.code.slice(1);
  helpersCode += `
export function getViUrlFor${capitalized}Slug(${lang.code}Slug: string): string {
  const m = getMappingBy${capitalized}Slug(${lang.code}Slug);
  return m ? \`/vi/cong-cu/\${m.viSlug}\` : "/vi/cong-cu";
}
`;
}

for (const lang of langs) {
  const capitalized = lang.code.charAt(0).toUpperCase() + lang.code.slice(1);
  helpersCode += `
export function get${capitalized}UrlForViSlug(viSlug: string): string {
  const m = getMappingByViSlug(viSlug);
  return m ? \`${lang.base}/\${m.${lang.slugKey}}\` : "${lang.base}";
}
`;
}

content += helpersCode;

fs.writeFileSync("src/lib/slug-map.ts", content, "utf-8");
console.log("Successfully updated src/lib/slug-map.ts with Vietnamese mapping and 15-way helpers!");

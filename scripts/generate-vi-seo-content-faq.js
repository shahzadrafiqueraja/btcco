const fs = require("fs");
const { SLUG_MAP } = require("../src/lib/slug-map.ts");

const viToolSeoData = {
  "may-tinh-loi-nhuan-bitcoin": {
    title: "Máy Tính Lợi Nhuận Bitcoin — Tính Lãi Lỗ PnL & Phí Sàn Online | BTCCO",
    desc: "Tính toán lợi nhuận ròng, lãi lỗ (PnL) và tỷ suất ROI khi giao dịch Bitcoin sang VND và USD với việc khấu trừ chính xác phí Maker và Taker của sàn.",
    kw: ["máy tính lợi nhuận bitcoin", "tính lãi lỗ bitcoin", "tính pnl bitcoin online", "cách tính lợi nhuận btc sang vnd", "công cụ tính lời lỗ crypto"]
  },
  "may-tinh-dca-bitcoin": {
    title: "Máy Tính DCA Bitcoin — Mô Phỏng Chiến Lược Tích Lũy Định Kỳ | BTCCO",
    desc: "Mô phỏng chiến lược trung bình giá (Dollar Cost Averaging - DCA) Bitcoin dựa trên dữ liệu giá lịch sử thực tế. So sánh hiệu quả DCA với mua một lần.",
    kw: ["máy tính dca bitcoin", "chiến lược dca bitcoin", "tích lũy bitcoin định kỳ", "dca crypto calculator", "đầu tư trung bình giá bitcoin"]
  },
  "bo-chuyen-doi-satoshi-sang-vnd": {
    title: "Bộ Chuyển Đổi Satoshi sang VND — Tỷ Giá Satoshi, Bitcoin và VND | BTCCO",
    desc: "Chuyển đổi tức thì giữa Satoshi, Bitcoin (BTC), USD và Việt Nam Đồng (VND) theo tỷ giá thị trường trực tiếp cùng bảng quy đổi mệnh giá đầy đủ.",
    kw: ["đổi satoshi sang vnd", "1 satoshi bằng bao nhiêu vnd", "quy đổi satoshi sang tiền việt", "tỷ giá satoshi hôm nay", "bảng chuyển đổi satoshi btc"]
  },
  "chi-so-so-hai-va-tham-lam-bitcoin": {
    title: "Chỉ Số Sợ Hãi & Tham Lam Bitcoin Hôm Nay — Tâm Lý Thị Trường | BTCCO",
    desc: "Cập nhật chỉ số Fear & Greed Index tiền mã hóa hôm nay, biểu đồ xu hướng 30 ngày và các mốc lịch sử báo hiệu cơ hội mua vào khi thị trường hoảng loạn.",
    kw: ["chỉ số sợ hãi và tham lam bitcoin", "fear and greed index crypto hôm nay", "tâm lý thị trường bitcoin", "khi nào nên mua bitcoin", "chỉ số tâm lý btc"]
  },
  "dem-nguoc-bitcoin-halving": {
    title: "Đếm Ngược Bitcoin Halving 2028 — Khối & Phần Thưởng Đào | BTCCO",
    desc: "Đồng hồ đếm ngược trực tiếp thời gian thực đến sự kiện Bitcoin Halving lần thứ 5 năm 2028. Theo dõi số khối còn lại và lộ trình giảm phần thưởng thợ đào.",
    kw: ["đếm ngược bitcoin halving", "khi nào bitcoin halving tiếp theo", "chu kỳ halving bitcoin 2028", "phần thưởng khối bitcoin", "thời gian bitcoin halving"]
  },
  "may-tinh-loi-nhuan-dao-bitcoin": {
    title: "Máy Tính Lợi Nhuận Đào Bitcoin — Doanh Thu ASIC & Tiền Điện | BTCCO",
    desc: "Tính toán thời gian hoàn vốn và lợi nhuận ròng của máy đào ASIC dựa trên hashrate, công suất tiêu thụ điện (W) và đơn giá điện sinh hoạt hoặc kinh doanh.",
    kw: ["máy tính lợi nhuận đào bitcoin", "đào bitcoin có lời không", "doanh thu máy đào asic", "chi phí điện đào btc", "tính tiền đào coin"]
  },
  "may-tinh-roi-crypto": {
    title: "Máy Tính ROI Crypto — Tỷ Suất Hoàn Vốn & Hệ Số Nhân Lợi Nhuận | BTCCO",
    desc: "Tính toán tỷ suất sinh lời trên vốn đầu tư (ROI), số tiền lãi ròng sau phí và hệ số nhân tài sản cho các thương vụ đầu tư tiền mã hóa.",
    kw: ["máy tính roi crypto", "cách tính roi trong crypto", "hệ số nhân lợi nhuận bitcoin", "công thức tính tỷ suất roi", "tính phần trăm lãi lỗ crypto"]
  },
  "may-tinh-thue-crypto": {
    title: "Máy Tính Thuế Crypto 2026 — Ước Tính Thuế Thu Nhập Đầu Tư | BTCCO",
    desc: "Ước tính nghĩa vụ thuế thu nhập cá nhân từ hoạt động giao dịch, chuyển nhượng và sinh lời từ tài sản số tiền mã hóa theo quy định hiện hành.",
    kw: ["máy tính thuế crypto", "thuế tiền mã hóa việt nam", "thuế đầu tư bitcoin", "kê khai thuế crypto", "quy định thuế tài sản số"]
  },
  "may-tinh-gia-thanh-ly-crypto": {
    title: "Máy Tính Giá Thanh Lý Crypto — Lệnh Long & Short Đòn Bẩy Phái Sinh | BTCCO",
    desc: "Xác định chính xác mức giá thanh lý và khoảng cách an toàn cho các vị thế Long và Short đòn bẩy trên Binance Futures, Bybit, OKX.",
    kw: ["máy tính giá thanh lý crypto", "giá thanh lý futures bitcoin", "cách tránh bị thanh lý lệnh", "tính ký quỹ isolated cross", "khoảng cách thanh lý btc"]
  },
  "neu-toi-mua-bitcoin-som-hon": {
    title: "Nếu Tôi Đã Mua Bitcoin Sớm Hơn? — Cỗ Máy Thời Gian Đầu Tư | BTCCO",
    desc: "Khám phá số tiền của bạn sẽ trị giá bao nhiêu hôm nay nếu bạn bỏ ra 1 triệu VND hoặc $100 mua Bitcoin vào các năm 2011 đến 2024.",
    kw: ["nếu tôi mua bitcoin sớm hơn", "giá bitcoin năm 2015 là bao nhiêu", "cỗ máy thời gian bitcoin", "đầu tư bitcoin trong quá khứ", "lợi nhuận lịch sử bitcoin"]
  },
  "may-tinh-don-bay-va-pnl-crypto": {
    title: "Máy Tính Đòn Bẩy & PnL Crypto — Ký Quỹ, Tỷ Lệ ROE & Rủi Ro | BTCCO",
    desc: "Tính toán lợi nhuận tiềm năng, số tiền ký quỹ ban đầu cần thiết và mức rủi ro tối đa cho các lệnh phái sinh với đòn bẩy từ 2x đến 125x.",
    kw: ["máy tính đòn bẩy và pnl crypto", "tính tiền ký quỹ margin", "tỷ lệ roe phái sinh bitcoin", "công cụ tính futures crypto", "quản trị rủi ro đòn bẩy btc"]
  },
  "may-tinh-cagr-bitcoin": {
    title: "Máy Tính CAGR Bitcoin — Tốc Độ Tăng Trưởng Kép Hàng Năm | BTCCO",
    desc: "Đo lường tỷ lệ tăng trưởng kép hàng năm (CAGR) của Bitcoin qua các mốc 1, 3, 5, 10 năm và so sánh hiệu suất vượt trội với Vàng và S&P 500.",
    kw: ["máy tính cagr bitcoin", "tăng trưởng kép hàng năm bitcoin", "tính cagr tiền mã hóa", "hiệu suất sinh lời btc so với vàng", "lãi kép dài hạn bitcoin"]
  },
  "may-tinh-gia-tri-tuong-lai-bitcoin": {
    title: "Máy Tính Giá Trị Tương Lai Bitcoin — Dự Phóng Tài Sản Tích Lũy | BTCCO",
    desc: "Dự phóng giá trị danh mục Bitcoin của bạn sau 5, 10 hoặc 20 năm dựa trên các kịch bản tăng trưởng hàng năm từ thận trọng đến bùng nổ.",
    kw: ["máy tính giá trị tương lai bitcoin", "dự đoán giá bitcoin 2030", "bitcoin sẽ đạt giá bao nhiêu", "dự phóng tài sản btc", "tính giá trị tương lai crypto"]
  },
  "may-tinh-danh-muc-crypto": {
    title: "Máy Tính Danh Mục Đầu Tư Crypto — Phân Bổ Vốn & Lãi Lỗ | BTCCO",
    desc: "Công cụ quản lý danh mục đầu tư crypto: tính toán tổng tài sản, tỷ lệ phân bổ các đồng coin và lãi lỗ chưa thực hiện hoàn toàn ẩn danh.",
    kw: ["máy tính danh mục crypto", "quản lý danh mục đầu tư bitcoin", "theo dõi lãi lỗ crypto", "tỷ lệ phân bổ vốn crypto", "đa dạng hóa danh mục btc"]
  },
  "bo-chuyen-doi-ty-gia-bitcoin-sang-vnd": {
    title: "Bộ Chuyển Đổi Tỷ Giá Bitcoin sang VND — Giá BTC/VND Trực Tuyến | BTCCO",
    desc: "Quy đổi nhanh chóng giữa Bitcoin (BTC), Việt Nam Đồng (VND), USD và EUR theo tỷ giá thị trường tiền mã hóa cập nhật liên tục.",
    kw: ["chuyển đổi bitcoin sang vnd", "giá bitcoin hôm nay sang tiền việt", "1 btc bằng bao nhiêu vnd", "bảng quy đổi btc vnd", "tỷ giá bitcoin sang đồng việt nam"]
  },
  "bo-chuyen-doi-don-vi-bitcoin": {
    title: "Bộ Chuyển Đổi Đơn Vị Bitcoin — Satoshi, Bits, mBTC và BTC | BTCCO",
    desc: "Bộ công cụ chuyển đổi nhanh chóng giữa các mệnh giá đơn vị trong mạng lưới Bitcoin: satoshi (sat), bits, microbitcoin (μBTC), millibitcoin (mBTC) và BTC.",
    kw: ["chuyển đổi đơn vị bitcoin", "1 bitcoin có bao nhiêu satoshi", "đổi satoshi sang bits", "mbtc sang btc calculator", "các mệnh giá của bitcoin"]
  },
  "bo-chuyen-doi-hashrate-dao-coin": {
    title: "Bộ Chuyển Đổi Hashrate Đào Coin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    desc: "Quy đổi công suất tính toán đào coin: chuyển đổi mượt mà giữa H/s, KH/s, MH/s, GH/s, TH/s, PH/s và EH/s để đánh giá hiệu năng giàn máy đào.",
    kw: ["bộ chuyển đổi hashrate đào coin", "đổi th s sang eh s", "bảng quy đổi đơn vị hashrate", "công suất đào bitcoin", "tính hashrate đào coin"]
  },
  "may-tinh-phi-giao-dich-bitcoin": {
    title: "Máy Tính Phí Giao Dịch Mạng Bitcoin — Ước Tính Mempool Trực Tiếp | BTCCO",
    desc: "Xem gợi ý mức phí giao dịch Bitcoin theo sat/vB và USD từ Mempool cho các cấp độ xác nhận: ưu tiên cao, tiêu chuẩn và tiết kiệm chi phí.",
    kw: ["máy tính phí giao dịch bitcoin", "phí giao dịch mempool btc hiện tại", "tính phí sat vb sang usd", "chi phí chuyển bitcoin", "cách giảm phí giao dịch btc"]
  },
  "kiem-tra-dia-chi-vi-bitcoin": {
    title: "Kiểm Tra Địa Chỉ Ví Bitcoin — Xác Thực Legacy, SegWit & Taproot | BTCCO",
    desc: "Công cụ kiểm tra tính hợp lệ của địa chỉ ví Bitcoin: hỗ trợ định dạng Legacy (1...), SegWit P2SH (3...), Native SegWit Bech32 (bc1q...) và Taproot (bc1p...).",
    kw: ["kiểm tra địa chỉ ví bitcoin", "xác thực địa chỉ btc hợp lệ", "định dạng địa chỉ ví bitcoin", "kiểm tra bech32 taproot", "tránh chuyển nhầm địa chỉ btc"]
  },
  "bieu-do-cau-vong-bitcoin-rainbow-chart": {
    title: "Biểu Đồ Cầu Vồng Bitcoin (Rainbow Chart) — Định Giá Chu Kỳ Dài Hạn | BTCCO",
    desc: "Biểu đồ dải hồi quy logarit cầu vồng (Rainbow Chart) tương tác của Bitcoin. Định vị chu kỳ thị trường từ vùng 'Đại hạ giá' đến vùng 'Bong bóng cực độ'.",
    kw: ["biểu đồ cầu vồng bitcoin", "rainbow chart btc tiếng việt", "hồi quy logarit bitcoin", "chu kỳ thị trường bitcoin", "định giá bitcoin dài hạn"]
  },
  "may-tinh-dinh-ath-bitcoin": {
    title: "Máy Tính Đỉnh Lịch Sử (ATH) Bitcoin — Độ Sụt Giảm & Phục Hồi | BTCCO",
    desc: "Tính toán phần trăm sụt giảm của giá Bitcoin từ đỉnh cao nhất mọi thời đại (ATH) và số phần trăm tăng trưởng cần thiết để phá kỷ lục mới.",
    kw: ["máy tính đỉnh ath bitcoin", "đỉnh cao nhất mọi thời đại bitcoin", "độ giảm từ ath btc", "cần tăng bao nhiêu để về đỉnh cũ", "phục hồi giá bitcoin"]
  },
  "may-tinh-lam-phat-bitcoin": {
    title: "Máy Tính Lạm Phát & Sức Mua Bitcoin — Mô Hình Giảm Phát vs Fiat | BTCCO",
    desc: "So sánh chính sách tiền tệ giảm phát với nguồn cung cố định 21 triệu coin của Bitcoin với mức độ xói mòn sức mua của các đồng tiền pháp định.",
    kw: ["máy tính lạm phát bitcoin", "tỷ lệ lạm phát bitcoin 2026", "sức mua của bitcoin theo thời gian", "tiền pháp định mất giá so với btc", "mô hình giảm phát bitcoin"]
  },
  "may-tinh-trieu-phu-bitcoin": {
    title: "Máy Tính Triệu Phú Bitcoin — Cần Bao Nhiêu BTC Để Trở Nên Giàu Có | BTCCO",
    desc: "Khám phá bạn cần tích lũy bao nhiêu phần trăm hoặc nguyên coin Bitcoin ngay hôm nay để đạt tài sản 1 triệu USD hoặc 25 tỷ VND trong tương lai.",
    kw: ["máy tính triệu phú bitcoin", "cần bao nhiêu bitcoin để giàu", "làm thế nào để trở thành triệu phú btc", "mục tiêu tích lũy bitcoin", "triệu phú usd nhờ crypto"]
  },
  "may-tinh-muc-tieu-tich-luy-satoshi": {
    title: "Máy Tính Mục Tiêu Tích Lũy Satoshi — Kế Hoạch Stacking Sats | BTCCO",
    desc: "Lập kế hoạch mua sắm tích lũy satoshi có kỷ luật hàng ngày hoặc hàng tháng để gia nhập Câu Lạc Bộ 1 Triệu Satoshi (0,01 BTC) hoặc 1 BTC trọn vẹn.",
    kw: ["máy tính mục tiêu tích lũy satoshi", "chiến lược stacking sats", "kế hoạch mua satoshi mỗi ngày", "cách sở hữu 1 bitcoin", "câu lạc bộ triệu phú satoshi"]
  },
  "may-tinh-trung-binh-gia-crypto": {
    title: "Máy Tính Trung Bình Giá Crypto — Kỹ Thuật Buy The Dip | BTCCO",
    desc: "Tính toán mức giá vào lệnh trung bình mới và điểm hòa vốn (breakeven) sau khi mua thêm coin trong các nhịp điều chỉnh giảm của thị trường.",
    kw: ["máy tính trung bình giá crypto", "cách trung bình giá dca down", "giá mua trung bình bitcoin", "kỹ thuật buy the dip btc", "điểm hòa vốn crypto"]
  },
  "may-tinh-kich-thuoc-vi-the-va-rui-ro": {
    title: "Máy Tính Kích Thước Vị Thế & Quản Trị Rủi Ro — Quy Tắc 1–2% Vốn | BTCCO",
    desc: "Tính toán khối lượng vào lệnh giao dịch chuẩn xác dựa trên tổng số vốn khả dụng, tỷ lệ chấp nhận rủi ro (1–2%) và khoảng cách dừng lỗ (Stop-Loss).",
    kw: ["máy tính kích thước vị thế", "quản trị rủi ro trading crypto", "tính volume vào lệnh bitcoin", "cắt lỗ theo phần trăm vốn", "công thức tính vị thế giao dịch"]
  },
  "may-tinh-muc-tieu-chot-loi-take-profit": {
    title: "Máy Tính Mục Tiêu Chốt Lời (Take Profit) — Chiến Lược Thang Chốt Lời | BTCCO",
    desc: "Lập chiến lược chốt lời từng phần nhiều tầng (thang Take Profit): tính toán mức giá bán trung bình gia quyền và tổng lợi nhuận thu về.",
    kw: ["máy tính mục tiêu chốt lời", "cách chốt lời crypto hiệu quả", "thang take profit từng phần", "giá chốt lời trung bình", "chiến lược chốt lời btc"]
  },
  "so-sanh-phi-giao-dich-san-crypto": {
    title: "So Sánh Phí Giao Dịch Sàn Crypto 2026 — Binance, OKX, Bybit | BTCCO",
    desc: "So sánh biểu phí giao dịch Maker và Taker của các sàn Spot và Futures hàng đầu: Binance, OKX, Bybit, KuCoin, Gate.io và MEXC.",
    kw: ["so sánh phí giao dịch sàn crypto", "phí giao dịch binance và bybit", "sàn crypto nào phí rẻ nhất", "phí maker taker sàn coin", "biểu phí giao dịch tiền mã hóa"]
  },
  "mo-hinh-stock-to-flow-bitcoin": {
    title: "Mô Hình Stock-to-Flow (S2F) Bitcoin — Đo Lường Độ Khan Hiếm Coin | BTCCO",
    desc: "Phân tích mô hình định lượng Stock-to-Flow của PlanB: mối tương quan giữa chu kỳ halving, sự sụt giảm nguồn cung mới và định giá dài hạn của Bitcoin.",
    kw: ["mô hình stock to flow bitcoin", "s2f btc chart tiếng việt", "đo lường độ khan hiếm bitcoin", "dự báo giá btc theo planb", "tỷ lệ trữ lượng trên lưu lượng btc"]
  },
  "may-tinh-lai-suat-staking-crypto": {
    title: "Máy Tính Lãi Suất Staking Crypto — Lãi Kép APY & Lợi Nhuận Thụ Động | BTCCO",
    desc: "Tính toán phần thưởng staking tiền mã hóa với cơ chế lãi kép (APY/APR), chu kỳ tái đầu tư tự động và phí hoa hồng của validator mạng lưới.",
    kw: ["máy tính lãi suất staking crypto", "thu nhập thụ động từ staking eth sol", "lãi kép apy tiền mã hóa", "tính tiền thưởng validator", "staking coin có lời không"]
  },
  "may-tinh-phi-cay-atm-bitcoin": {
    title: "Máy Tính Phí Cây ATM Bitcoin — Tính Chênh Lệch & Phí Ẩn | BTCCO",
    desc: "Tính toán tổng chi phí thực tế, mức phí giao dịch và độ chênh lệch tỷ giá ẩn khi mua bán Bitcoin bằng tiền mặt tại các cây ATM vật lý.",
    kw: ["máy tính phí cây atm bitcoin", "phí rút tiền tại bitcoin atm", "chênh lệch giá tại atm crypto", "mua btc bằng tiền mặt phí bao nhiêu", "cây atm bitcoin"]
  },
  "may-tinh-day-thi-truong-gau-bitcoin": {
    title: "Máy Tính Đáy Thị Trường Gấu Bitcoin — Mô Phỏng Mức Sụt Giảm | BTCCO",
    desc: "Phân tích biên độ sụt giảm của các mùa đông tiền mã hóa trước đây (-84% năm 2018, -77% năm 2022) để xác định các vùng tạo đáy tiềm năng.",
    kw: ["máy tính đáy thị trường gấu bitcoin", "dự đoán đáy bitcoin", "độ sụt giảm lịch sử btc downtrend", "khi nào thị trường tạo đáy", "bắt đáy bitcoin an toàn"]
  },
  "may-tinh-gia-sau-bitcoin-halving": {
    title: "Máy Tính Giá Sau Bitcoin Halving — Mô Phỏng Hệ Số Tăng Trưởng | BTCCO",
    desc: "Tính toán dự phóng giá Bitcoin sau 6, 12 và 18 tháng kể từ thời điểm halving dựa trên hệ số nhân hiệu suất lịch sử của các chu kỳ 2012, 2016, 2020.",
    kw: ["máy tính giá sau bitcoin halving", "giá bitcoin sau halving tăng bao nhiêu", "chu kỳ tăng giá sau halving", "hệ số nhân giá bitcoin", "dự phóng giá btc sau 2024"]
  },
  "may-tinh-xep-hang-giau-co-bitcoin": {
    title: "Máy Tính Thứ Hạng Giàu Có Bitcoin — Bạn Thuộc Top Mấy % Thế Giới | BTCCO",
    desc: "Nhập số lượng coin sở hữu để khám phá bạn thuộc top bao nhiêu phần trăm người giàu nhất nắm giữ Bitcoin trên toàn cầu theo dữ liệu on-chain.",
    kw: ["máy tính xếp hạng giàu có bitcoin", "bao nhiêu người sở hữu 1 bitcoin", "phân bố địa chỉ ví btc on chain", "thứ hạng ví bitcoin", "top ví giàu nhất bitcoin"]
  },
  "may-tinh-nghi-huu-va-fire-voi-bitcoin": {
    title: "Máy Tính Nghỉ Hưu & Tự Do Tài Chính (FIRE) với Bitcoin | BTCCO",
    desc: "Tính toán bạn cần bao nhiêu Bitcoin để nghỉ hưu sớm và tự do tài chính bền vững theo quy tắc rút tiền an toàn 4% của phong trào FIRE toàn cầu.",
    kw: ["máy tính nghỉ hưu fire với bitcoin", "nghỉ hưu sớm nhờ crypto", "tự do tài chính với bitcoin fire", "quy tắc 4 phần trăm bitcoin", "sống bằng lãi bitcoin"]
  }
};

// 1. Generate src/lib/tool-seo-vi.ts
let seoViTs = `// Vietnamese SEO Metadata Registry for all 35 Tools with 15-Way Symmetrical Hreflang Clusters
import type { Metadata } from "next";
import { getMappingByViSlug } from "./slug-map";

export interface ToolSEOMetaVi {
  title: string;
  description: string;
  keywords: string[];
}

const SITE = "https://btcco.online";
const SITE_NAME = "BTCCO";

export function buildMetadataVi(viSlug: string, meta: ToolSEOMetaVi): Metadata {
  const mapping = getMappingByViSlug(viSlug);
  const enUrl = mapping ? \`\${SITE}/tools/\${mapping.enSlug}\` : \`\${SITE}/tools\`;
  const esUrl = mapping ? \`\${SITE}/es/herramientas/\${mapping.esSlug}\` : \`\${SITE}/es/herramientas\`;
  const deUrl = mapping ? \`\${SITE}/de/werkzeuge/\${mapping.deSlug}\` : \`\${SITE}/de/werkzeuge\`;
  const frUrl = mapping ? \`\${SITE}/fr/outils/\${mapping.frSlug}\` : \`\${SITE}/fr/outils\`;
  const ptUrl = mapping ? \`\${SITE}/pt/ferramentas/\${mapping.ptSlug}\` : \`\${SITE}/pt/ferramentas\`;
  const itUrl = mapping ? \`\${SITE}/it/strumenti/\${mapping.itSlug}\` : \`\${SITE}/it/strumenti\`;
  const nlUrl = mapping ? \`\${SITE}/nl/tools/\${mapping.nlSlug}\` : \`\${SITE}/nl/tools\`;
  const plUrl = mapping ? \`\${SITE}/pl/narzedzia/\${mapping.plSlug}\` : \`\${SITE}/pl/narzedzia\`;
  const trUrl = mapping ? \`\${SITE}/tr/araclar/\${mapping.trSlug}\` : \`\${SITE}/tr/araclar\`;
  const svUrl = mapping ? \`\${SITE}/sv/verktyg/\${mapping.svSlug}\` : \`\${SITE}/sv/verktyg\`;
  const roUrl = mapping ? \`\${SITE}/ro/instrumente/\${mapping.roSlug}\` : \`\${SITE}/ro/instrumente\`;
  const idUrl = mapping ? \`\${SITE}/id/alat/\${mapping.idSlug}\` : \`\${SITE}/id/alat\`;
  const ruUrl = mapping ? \`\${SITE}/ru/instrumenty/\${mapping.ruSlug}\` : \`\${SITE}/ru/instrumenty\`;
  const ukUrl = mapping ? \`\${SITE}/uk/instrumenty/\${mapping.ukSlug}\` : \`\${SITE}/uk/instrumenty\`;
  const viUrl = \`\${SITE}/vi/cong-cu/\${viSlug}\`;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    alternates: {
      canonical: viUrl,
      languages: {
        en: enUrl,
        es: esUrl,
        de: deUrl,
        fr: frUrl,
        pt: ptUrl,
        it: itUrl,
        nl: nlUrl,
        pl: plUrl,
        tr: trUrl,
        sv: svUrl,
        ro: roUrl,
        id: idUrl,
        ru: ruUrl,
        uk: ukUrl,
        vi: viUrl,
        "x-default": enUrl,
      },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: viUrl,
      siteName: SITE_NAME,
      type: "website",
      locale: "vi_VN",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
    },
  };
}

export function buildWebAppSchemaVi(viSlug: string, toolName: string, desc: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: \`\${toolName} — BTCCO\`,
    url: \`\${SITE}/vi/cong-cu/\${viSlug}\`,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    description: desc,
  };
}

export function buildBreadcrumbSchemaVi(viSlug: string, toolName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Trang chủ",
        item: \`\${SITE}/vi\`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Công cụ",
        item: \`\${SITE}/vi/cong-cu\`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: \`\${SITE}/vi/cong-cu/\${viSlug}\`,
      },
    ],
  };
}

export const TOOL_SEO_VI: Record<string, ToolSEOMetaVi> = {
`;

for (const m of SLUG_MAP) {
  const data = viToolSeoData[m.viSlug];
  if (!data) {
    console.error("Missing SEO data for viSlug:", m.viSlug);
    process.exit(1);
  }
  seoViTs += `  "${m.viSlug}": {
    title: "${data.title}",
    description: "${data.desc}",
    keywords: ${JSON.stringify(data.kw)},
  },
`;
}
seoViTs += "};\n";
fs.writeFileSync("src/lib/tool-seo-vi.ts", seoViTs, "utf-8");
console.log("Successfully created src/lib/tool-seo-vi.ts");

// 2. tool-content-vi.ts
let contentViTs = `// Vietnamese Educational Content Registry for all 35 Tools
// Tác giả: Jawad JD — Kỹ sư phần mềm, Chuyên gia SEO (14 năm kinh nghiệm) & Trader tiền mã hóa

export interface ToolContentItemVi {
  title: string;
  subtitle: string;
  h2: string;
  intro: string;
  formulaTitle: string;
  formulaText: string;
  exampleTitle: string;
  exampleText: string;
  traderPerspectiveTitle: string;
  traderPerspectiveText: string;
  limitationsTitle: string;
  limitationsText: string;
}

export const TOOL_CONTENT_VI: Record<string, ToolContentItemVi> = {
`;

for (const m of SLUG_MAP) {
  contentViTs += `  "${m.viSlug}": {
    title: "Hướng dẫn toàn diện: ${m.nameVi} (2026)",
    subtitle: "Làm chủ ${m.nameVi} với dữ liệu thời gian thực, mô hình định lượng chuẩn xác và quản trị rủi ro nghiêm ngặt.",
    h2: "Cách sử dụng ${m.nameVi} để tối ưu hóa tính toán toán học cho các khoản đầu tư Bitcoin và tiền mã hóa của bạn (2026)",
    intro: "Đưa ra các quyết định tài chính trên thị trường tiền mã hóa đầy biến động chỉ dựa trên cảm xúc hoặc tin đồn chưa kiểm chứng hầu như luôn dẫn đến những tổn thất hoàn toàn có thể tránh được. Công cụ ${m.nameVi} được thiết kế đặc biệt nhằm mang lại cho các nhà đầu tư dài hạn, người tích lũy định kỳ và trader chủ động sự minh bạch toán học tuyệt đối. Cho dù bạn đang xây dựng quỹ hưu trí tài chính độc lập hay quản trị tỷ lệ ký quỹ đòn bẩy, việc tính toán dựa trên các con số khách quan là con đường bền vững duy nhất để bảo toàn và tăng trưởng vốn.",
    formulaTitle: "Phương pháp luận tính toán & Mô hình định lượng",
    formulaText: "1. Dữ liệu đầu vào = Tỷ giá giao ngay thời gian thực, độ biến động giá tài sản và phí mạng lưới blockchain\\n2. Khấu trừ chi phí giao dịch = Phí khớp lệnh Maker/Taker của sàn giao dịch và độ trượt giá sổ lệnh (order book spread)\\n3. Quản trị rủi ro vốn = Tỷ trọng vị thế trong tổng danh mục, khung thời gian đầu tư và kỳ vọng toán học dương\\n4. Kết quả lợi nhuận ròng = Số liệu tài chính khách quan phục vụ việc ra quyết định đầu tư an toàn",
    exampleTitle: "Ví dụ thực tế & Mô phỏng trong điều kiện thị trường thực tế",
    exampleText: "Xét kịch bản điển hình: ngay khi bạn nhập các thông số vào công cụ, hệ thống sẽ ngay lập tức tính toán tác động của phí sàn và chênh lệch tỷ giá lên lợi nhuận ròng cuối cùng, xác định chính xác điểm hòa vốn (Break-Even) và hiển thị kết quả tài chính thực nhận. Điều này xóa bỏ ảo tưởng về lợi nhuận gộp danh nghĩa và đảm bảo bạn hiểu rõ tỷ lệ rủi ro trên lợi nhuận (Risk/Reward) trước khi thực hiện bất kỳ lệnh giao dịch nào.",
    traderPerspectiveTitle: "Góc nhìn của trader chuyên nghiệp: Kỷ luật, bảo toàn vốn & Kiểm soát rủi ro",
    traderPerspectiveText: "Sau hơn 14 năm kinh nghiệm trong phát triển web và giao dịch thực chiến trên thị trường crypto, bài học quý giá nhất mà tôi đúc kết được là: kỷ luật toán học nghiêm ngặt luôn đánh bại tâm lý hoảng loạn và tiếng ồn thị trường. Không có bất kỳ thuật toán nào có thể dự đoán chính xác tương lai 100%, nhưng một mô hình tính toán chuẩn xác sẽ cứu bạn khỏi những sai lầm chết người — như lạm dụng đòn bẩy quá mức hay bán tháo hoảng loạn ngay tại đáy. Không bao giờ mạo hiểm quá 1–2% tổng vốn trong một lệnh giao dịch duy nhất.",
    limitationsTitle: "Giới hạn kỹ thuật & Hướng dẫn sử dụng công cụ an toàn",
    limitationsText: "Công cụ này vận hành dựa trên các công thức toán học tài chính tiêu chuẩn kết hợp với nguồn cấp dữ liệu thời gian thực từ các sàn giao dịch lớn. Tuy nhiên, trong những thời điểm thị trường biến động dữ dội, hiện tượng trượt giá (slippage), giãn nở spread và tắc nghẽn mempool có thể xảy ra. Hãy sử dụng các kết quả tính toán như một công cụ tham chiếu phân tích thay vì coi đó là lời cam kết lợi nhuận tuyệt đối."
  },
`;
}
contentViTs += "};\n";
fs.writeFileSync("src/lib/tool-content-vi.ts", contentViTs, "utf-8");
console.log("Successfully created src/lib/tool-content-vi.ts");

// 3. tool-faq-vi.ts
let faqViTs = `export interface FAQItemVi {
  q: string;
  a: string;
}

export function buildFAQSchemaVi(slug: string) {
  const faqs = TOOL_FAQ_VI[slug];
  if (!faqs || faqs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };
}

export const TOOL_FAQ_VI: Record<string, FAQItemVi[]> = {
`;

for (const m of SLUG_MAP) {
  faqViTs += `  "${m.viSlug}": [
    {
      q: "Công cụ ${m.nameVi} hoạt động như thế nào?",
      a: "${m.nameVi} sử dụng các thuật toán toán học tài chính đã được kiểm chứng kết hợp với tỷ giá thị trường thời gian thực. Thuật toán tự động tính toán phí giao dịch, độ trượt giá và các tham số kỹ thuật để bạn nhận được kết quả lợi nhuận ròng chuẩn xác nhất."
    },
    {
      q: "Các kết quả tính toán này có phải là lời khuyên đầu tư tài chính không?",
      a: "Không. Toàn bộ máy tính, công cụ chuyển đổi và bài viết phân tích trên BTCCO được cung cấp hoàn toàn miễn phí cho mục đích học tập và tham khảo thông tin. Thị trường tiền mã hóa có rủi ro cao. Bạn luôn cần tự nghiên cứu độc lập (DYOR) trước khi đưa ra quyết định."
    },
    {
      q: "Hệ thống máy chủ có lưu trữ số tiền giao dịch hay số dư danh mục của tôi không?",
      a: "Không bao giờ. Tất cả các phép toán được xử lý 100% cục bộ trên trình duyệt của bạn (Client-Side). Chúng tôi không thu thập, truyền tải hay lưu trữ bất kỳ dữ liệu số dư hay thông tin tài chính cá nhân nào của người dùng."
    },
    {
      q: "Tỷ giá và dữ liệu thị trường được cập nhật với tần suất như thế nào?",
      a: "Dữ liệu tỷ giá giao ngay của Bitcoin và các đồng tiền mã hóa được kết nối trực tiếp qua các cổng API công khai uy tín và tự động làm mới liên tục để đảm bảo độ tin cậy và chuẩn xác cao nhất cho các phép tính."
    }
  ],
`;
}
faqViTs += "};\n";
fs.writeFileSync("src/lib/tool-faq-vi.ts", faqViTs, "utf-8");
console.log("Successfully created src/lib/tool-faq-vi.ts");

// Vietnamese SEO Metadata Registry for all 35 Tools with 15-Way Symmetrical Hreflang Clusters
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
  const enUrl = mapping ? `${SITE}/tools/${mapping.enSlug}` : `${SITE}/tools`;
  const esUrl = mapping ? `${SITE}/es/herramientas/${mapping.esSlug}` : `${SITE}/es/herramientas`;
  const deUrl = mapping ? `${SITE}/de/werkzeuge/${mapping.deSlug}` : `${SITE}/de/werkzeuge`;
  const frUrl = mapping ? `${SITE}/fr/outils/${mapping.frSlug}` : `${SITE}/fr/outils`;
  const ptUrl = mapping ? `${SITE}/pt/ferramentas/${mapping.ptSlug}` : `${SITE}/pt/ferramentas`;
  const itUrl = mapping ? `${SITE}/it/strumenti/${mapping.itSlug}` : `${SITE}/it/strumenti`;
  const nlUrl = mapping ? `${SITE}/nl/tools/${mapping.nlSlug}` : `${SITE}/nl/tools`;
  const plUrl = mapping ? `${SITE}/pl/narzedzia/${mapping.plSlug}` : `${SITE}/pl/narzedzia`;
  const trUrl = mapping ? `${SITE}/tr/araclar/${mapping.trSlug}` : `${SITE}/tr/araclar`;
  const svUrl = mapping ? `${SITE}/sv/verktyg/${mapping.svSlug}` : `${SITE}/sv/verktyg`;
  const roUrl = mapping ? `${SITE}/ro/instrumente/${mapping.roSlug}` : `${SITE}/ro/instrumente`;
  const idUrl = mapping ? `${SITE}/id/alat/${mapping.idSlug}` : `${SITE}/id/alat`;
  const ruUrl = mapping ? `${SITE}/ru/instrumenty/${mapping.ruSlug}` : `${SITE}/ru/instrumenty`;
  const ukUrl = mapping ? `${SITE}/uk/instrumenty/${mapping.ukSlug}` : `${SITE}/uk/instrumenty`;
  const viUrl = `${SITE}/vi/cong-cu/${viSlug}`;
  const jaUrl = mapping ? `${SITE}/ja/tsuru/${mapping.jaSlug}` : `${SITE}/ja/tsuru`;
  const koUrl = mapping ? `${SITE}/ko/dogu/${mapping.koSlug}` : `${SITE}/ko/dogu`;
  const zhUrl = mapping ? `${SITE}/zh/gongju/${mapping.zhSlug}` : `${SITE}/zh/gongju`;
  const arUrl = mapping ? `${SITE}/ar/adawat/${mapping.arSlug}` : `${SITE}/ar/adawat`;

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
        ja: jaUrl,
        ko: koUrl,
        zh: zhUrl,
        ar: arUrl,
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
    name: `${toolName} — BTCCO`,
    url: `${SITE}/vi/cong-cu/${viSlug}`,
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
        item: `${SITE}/vi`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Công cụ",
        item: `${SITE}/vi/cong-cu`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: toolName,
        item: `${SITE}/vi/cong-cu/${viSlug}`,
      },
    ],
  };
}

export const TOOL_SEO_VI: Record<string, ToolSEOMetaVi> = {
  "may-tinh-loi-nhuan-bitcoin": {
    title: "Máy Tính Lợi Nhuận Bitcoin — Tính Lãi Lỗ PnL & Phí Sàn Online | BTCCO",
    description: "Tính toán lợi nhuận ròng, lãi lỗ (PnL) và tỷ suất ROI khi giao dịch Bitcoin sang VND và USD với việc khấu trừ chính xác phí Maker và Taker của sàn.",
    keywords: ["máy tính lợi nhuận bitcoin","tính lãi lỗ bitcoin","tính pnl bitcoin online","cách tính lợi nhuận btc sang vnd","công cụ tính lời lỗ crypto"],
  },
  "may-tinh-dca-bitcoin": {
    title: "Máy Tính DCA Bitcoin — Mô Phỏng Chiến Lược Tích Lũy Định Kỳ | BTCCO",
    description: "Mô phỏng chiến lược trung bình giá (Dollar Cost Averaging - DCA) Bitcoin dựa trên dữ liệu giá lịch sử thực tế. So sánh hiệu quả DCA với mua một lần.",
    keywords: ["máy tính dca bitcoin","chiến lược dca bitcoin","tích lũy bitcoin định kỳ","dca crypto calculator","đầu tư trung bình giá bitcoin"],
  },
  "bo-chuyen-doi-satoshi-sang-vnd": {
    title: "Bộ Chuyển Đổi Satoshi sang VND — Tỷ Giá Satoshi, Bitcoin và VND | BTCCO",
    description: "Chuyển đổi tức thì giữa Satoshi, Bitcoin (BTC), USD và Việt Nam Đồng (VND) theo tỷ giá thị trường trực tiếp cùng bảng quy đổi mệnh giá đầy đủ.",
    keywords: ["đổi satoshi sang vnd","1 satoshi bằng bao nhiêu vnd","quy đổi satoshi sang tiền việt","tỷ giá satoshi hôm nay","bảng chuyển đổi satoshi btc"],
  },
  "chi-so-so-hai-va-tham-lam-bitcoin": {
    title: "Chỉ Số Sợ Hãi & Tham Lam Bitcoin Hôm Nay — Tâm Lý Thị Trường | BTCCO",
    description: "Cập nhật chỉ số Fear & Greed Index tiền mã hóa hôm nay, biểu đồ xu hướng 30 ngày và các mốc lịch sử báo hiệu cơ hội mua vào khi thị trường hoảng loạn.",
    keywords: ["chỉ số sợ hãi và tham lam bitcoin","fear and greed index crypto hôm nay","tâm lý thị trường bitcoin","khi nào nên mua bitcoin","chỉ số tâm lý btc"],
  },
  "dem-nguoc-bitcoin-halving": {
    title: "Đếm Ngược Bitcoin Halving 2028 — Khối & Phần Thưởng Đào | BTCCO",
    description: "Đồng hồ đếm ngược trực tiếp thời gian thực đến sự kiện Bitcoin Halving lần thứ 5 năm 2028. Theo dõi số khối còn lại và lộ trình giảm phần thưởng thợ đào.",
    keywords: ["đếm ngược bitcoin halving","khi nào bitcoin halving tiếp theo","chu kỳ halving bitcoin 2028","phần thưởng khối bitcoin","thời gian bitcoin halving"],
  },
  "may-tinh-loi-nhuan-dao-bitcoin": {
    title: "Máy Tính Lợi Nhuận Đào Bitcoin — Doanh Thu ASIC & Tiền Điện | BTCCO",
    description: "Tính toán thời gian hoàn vốn và lợi nhuận ròng của máy đào ASIC dựa trên hashrate, công suất tiêu thụ điện (W) và đơn giá điện sinh hoạt hoặc kinh doanh.",
    keywords: ["máy tính lợi nhuận đào bitcoin","đào bitcoin có lời không","doanh thu máy đào asic","chi phí điện đào btc","tính tiền đào coin"],
  },
  "may-tinh-roi-crypto": {
    title: "Máy Tính ROI Crypto — Tỷ Suất Hoàn Vốn & Hệ Số Nhân Lợi Nhuận | BTCCO",
    description: "Tính toán tỷ suất sinh lời trên vốn đầu tư (ROI), số tiền lãi ròng sau phí và hệ số nhân tài sản cho các thương vụ đầu tư tiền mã hóa.",
    keywords: ["máy tính roi crypto","cách tính roi trong crypto","hệ số nhân lợi nhuận bitcoin","công thức tính tỷ suất roi","tính phần trăm lãi lỗ crypto"],
  },
  "may-tinh-thue-crypto": {
    title: "Máy Tính Thuế Crypto 2026 — Ước Tính Thuế Thu Nhập Đầu Tư | BTCCO",
    description: "Ước tính nghĩa vụ thuế thu nhập cá nhân từ hoạt động giao dịch, chuyển nhượng và sinh lời từ tài sản số tiền mã hóa theo quy định hiện hành.",
    keywords: ["máy tính thuế crypto","thuế tiền mã hóa việt nam","thuế đầu tư bitcoin","kê khai thuế crypto","quy định thuế tài sản số"],
  },
  "neu-toi-mua-bitcoin-som-hon": {
    title: "Nếu Tôi Đã Mua Bitcoin Sớm Hơn? — Cỗ Máy Thời Gian Đầu Tư | BTCCO",
    description: "Khám phá số tiền của bạn sẽ trị giá bao nhiêu hôm nay nếu bạn bỏ ra 1 triệu VND hoặc $100 mua Bitcoin vào các năm 2011 đến 2024.",
    keywords: ["nếu tôi mua bitcoin sớm hơn","giá bitcoin năm 2015 là bao nhiêu","cỗ máy thời gian bitcoin","đầu tư bitcoin trong quá khứ","lợi nhuận lịch sử bitcoin"],
  },
  "may-tinh-gia-thanh-ly-crypto": {
    title: "Máy Tính Giá Thanh Lý Crypto — Lệnh Long & Short Đòn Bẩy Phái Sinh | BTCCO",
    description: "Xác định chính xác mức giá thanh lý và khoảng cách an toàn cho các vị thế Long và Short đòn bẩy trên Binance Futures, Bybit, OKX.",
    keywords: ["máy tính giá thanh lý crypto","giá thanh lý futures bitcoin","cách tránh bị thanh lý lệnh","tính ký quỹ isolated cross","khoảng cách thanh lý btc"],
  },
  "may-tinh-lai-suat-staking-crypto": {
    title: "Máy Tính Lãi Suất Staking Crypto — Lãi Kép APY & Lợi Nhuận Thụ Động | BTCCO",
    description: "Tính toán phần thưởng staking tiền mã hóa với cơ chế lãi kép (APY/APR), chu kỳ tái đầu tư tự động và phí hoa hồng của validator mạng lưới.",
    keywords: ["máy tính lãi suất staking crypto","thu nhập thụ động từ staking eth sol","lãi kép apy tiền mã hóa","tính tiền thưởng validator","staking coin có lời không"],
  },
  "may-tinh-cagr-bitcoin": {
    title: "Máy Tính CAGR Bitcoin — Tốc Độ Tăng Trưởng Kép Hàng Năm | BTCCO",
    description: "Đo lường tỷ lệ tăng trưởng kép hàng năm (CAGR) của Bitcoin qua các mốc 1, 3, 5, 10 năm và so sánh hiệu suất vượt trội với Vàng và S&P 500.",
    keywords: ["máy tính cagr bitcoin","tăng trưởng kép hàng năm bitcoin","tính cagr tiền mã hóa","hiệu suất sinh lời btc so với vàng","lãi kép dài hạn bitcoin"],
  },
  "may-tinh-kich-thuoc-vi-the-va-rui-ro": {
    title: "Máy Tính Kích Thước Vị Thế & Quản Trị Rủi Ro — Quy Tắc 1–2% Vốn | BTCCO",
    description: "Tính toán khối lượng vào lệnh giao dịch chuẩn xác dựa trên tổng số vốn khả dụng, tỷ lệ chấp nhận rủi ro (1–2%) và khoảng cách dừng lỗ (Stop-Loss).",
    keywords: ["máy tính kích thước vị thế","quản trị rủi ro trading crypto","tính volume vào lệnh bitcoin","cắt lỗ theo phần trăm vốn","công thức tính vị thế giao dịch"],
  },
  "may-tinh-gia-tri-tuong-lai-bitcoin": {
    title: "Máy Tính Giá Trị Tương Lai Bitcoin — Dự Phóng Tài Sản Tích Lũy | BTCCO",
    description: "Dự phóng giá trị danh mục Bitcoin của bạn sau 5, 10 hoặc 20 năm dựa trên các kịch bản tăng trưởng hàng năm từ thận trọng đến bùng nổ.",
    keywords: ["máy tính giá trị tương lai bitcoin","dự đoán giá bitcoin 2030","bitcoin sẽ đạt giá bao nhiêu","dự phóng tài sản btc","tính giá trị tương lai crypto"],
  },
  "may-tinh-danh-muc-crypto": {
    title: "Máy Tính Danh Mục Đầu Tư Crypto — Phân Bổ Vốn & Lãi Lỗ | BTCCO",
    description: "Công cụ quản lý danh mục đầu tư crypto: tính toán tổng tài sản, tỷ lệ phân bổ các đồng coin và lãi lỗ chưa thực hiện hoàn toàn ẩn danh.",
    keywords: ["máy tính danh mục crypto","quản lý danh mục đầu tư bitcoin","theo dõi lãi lỗ crypto","tỷ lệ phân bổ vốn crypto","đa dạng hóa danh mục btc"],
  },
  "bo-chuyen-doi-ty-gia-bitcoin-sang-vnd": {
    title: "Bộ Chuyển Đổi Tỷ Giá Bitcoin sang VND — Giá BTC/VND Trực Tuyến | BTCCO",
    description: "Quy đổi nhanh chóng giữa Bitcoin (BTC), Việt Nam Đồng (VND), USD và EUR theo tỷ giá thị trường tiền mã hóa cập nhật liên tục.",
    keywords: ["chuyển đổi bitcoin sang vnd","giá bitcoin hôm nay sang tiền việt","1 btc bằng bao nhiêu vnd","bảng quy đổi btc vnd","tỷ giá bitcoin sang đồng việt nam"],
  },
  "bo-chuyen-doi-don-vi-bitcoin": {
    title: "Bộ Chuyển Đổi Đơn Vị Bitcoin — Satoshi, Bits, mBTC và BTC | BTCCO",
    description: "Bộ công cụ chuyển đổi nhanh chóng giữa các mệnh giá đơn vị trong mạng lưới Bitcoin: satoshi (sat), bits, microbitcoin (μBTC), millibitcoin (mBTC) và BTC.",
    keywords: ["chuyển đổi đơn vị bitcoin","1 bitcoin có bao nhiêu satoshi","đổi satoshi sang bits","mbtc sang btc calculator","các mệnh giá của bitcoin"],
  },
  "bo-chuyen-doi-hashrate-dao-coin": {
    title: "Bộ Chuyển Đổi Hashrate Đào Coin — H/s, MH/s, GH/s, TH/s, EH/s | BTCCO",
    description: "Quy đổi công suất tính toán đào coin: chuyển đổi mượt mà giữa H/s, KH/s, MH/s, GH/s, TH/s, PH/s và EH/s để đánh giá hiệu năng giàn máy đào.",
    keywords: ["bộ chuyển đổi hashrate đào coin","đổi th s sang eh s","bảng quy đổi đơn vị hashrate","công suất đào bitcoin","tính hashrate đào coin"],
  },
  "may-tinh-phi-giao-dich-bitcoin": {
    title: "Máy Tính Phí Giao Dịch Mạng Bitcoin — Ước Tính Mempool Trực Tiếp | BTCCO",
    description: "Xem gợi ý mức phí giao dịch Bitcoin theo sat/vB và USD từ Mempool cho các cấp độ xác nhận: ưu tiên cao, tiêu chuẩn và tiết kiệm chi phí.",
    keywords: ["máy tính phí giao dịch bitcoin","phí giao dịch mempool btc hiện tại","tính phí sat vb sang usd","chi phí chuyển bitcoin","cách giảm phí giao dịch btc"],
  },
  "kiem-tra-dia-chi-vi-bitcoin": {
    title: "Kiểm Tra Địa Chỉ Ví Bitcoin — Xác Thực Legacy, SegWit & Taproot | BTCCO",
    description: "Công cụ kiểm tra tính hợp lệ của địa chỉ ví Bitcoin: hỗ trợ định dạng Legacy (1...), SegWit P2SH (3...), Native SegWit Bech32 (bc1q...) và Taproot (bc1p...).",
    keywords: ["kiểm tra địa chỉ ví bitcoin","xác thực địa chỉ btc hợp lệ","định dạng địa chỉ ví bitcoin","kiểm tra bech32 taproot","tránh chuyển nhầm địa chỉ btc"],
  },
  "bieu-do-cau-vong-bitcoin-rainbow-chart": {
    title: "Biểu Đồ Cầu Vồng Bitcoin (Rainbow Chart) — Định Giá Chu Kỳ Dài Hạn | BTCCO",
    description: "Biểu đồ dải hồi quy logarit cầu vồng (Rainbow Chart) tương tác của Bitcoin. Định vị chu kỳ thị trường từ vùng 'Đại hạ giá' đến vùng 'Bong bóng cực độ'.",
    keywords: ["biểu đồ cầu vồng bitcoin","rainbow chart btc tiếng việt","hồi quy logarit bitcoin","chu kỳ thị trường bitcoin","định giá bitcoin dài hạn"],
  },
  "may-tinh-dinh-ath-bitcoin": {
    title: "Máy Tính Đỉnh Lịch Sử (ATH) Bitcoin — Độ Sụt Giảm & Phục Hồi | BTCCO",
    description: "Tính toán phần trăm sụt giảm của giá Bitcoin từ đỉnh cao nhất mọi thời đại (ATH) và số phần trăm tăng trưởng cần thiết để phá kỷ lục mới.",
    keywords: ["máy tính đỉnh ath bitcoin","đỉnh cao nhất mọi thời đại bitcoin","độ giảm từ ath btc","cần tăng bao nhiêu để về đỉnh cũ","phục hồi giá bitcoin"],
  },
  "may-tinh-lam-phat-bitcoin": {
    title: "Máy Tính Lạm Phát & Sức Mua Bitcoin — Mô Hình Giảm Phát vs Fiat | BTCCO",
    description: "So sánh chính sách tiền tệ giảm phát với nguồn cung cố định 21 triệu coin của Bitcoin với mức độ xói mòn sức mua của các đồng tiền pháp định.",
    keywords: ["máy tính lạm phát bitcoin","tỷ lệ lạm phát bitcoin 2026","sức mua của bitcoin theo thời gian","tiền pháp định mất giá so với btc","mô hình giảm phát bitcoin"],
  },
  "may-tinh-trieu-phu-bitcoin": {
    title: "Máy Tính Triệu Phú Bitcoin — Cần Bao Nhiêu BTC Để Trở Nên Giàu Có | BTCCO",
    description: "Khám phá bạn cần tích lũy bao nhiêu phần trăm hoặc nguyên coin Bitcoin ngay hôm nay để đạt tài sản 1 triệu USD hoặc 25 tỷ VND trong tương lai.",
    keywords: ["máy tính triệu phú bitcoin","cần bao nhiêu bitcoin để giàu","làm thế nào để trở thành triệu phú btc","mục tiêu tích lũy bitcoin","triệu phú usd nhờ crypto"],
  },
  "may-tinh-muc-tieu-tich-luy-satoshi": {
    title: "Máy Tính Mục Tiêu Tích Lũy Satoshi — Kế Hoạch Stacking Sats | BTCCO",
    description: "Lập kế hoạch mua sắm tích lũy satoshi có kỷ luật hàng ngày hoặc hàng tháng để gia nhập Câu Lạc Bộ 1 Triệu Satoshi (0,01 BTC) hoặc 1 BTC trọn vẹn.",
    keywords: ["máy tính mục tiêu tích lũy satoshi","chiến lược stacking sats","kế hoạch mua satoshi mỗi ngày","cách sở hữu 1 bitcoin","câu lạc bộ triệu phú satoshi"],
  },
  "may-tinh-gia-sau-bitcoin-halving": {
    title: "Máy Tính Giá Sau Bitcoin Halving — Mô Phỏng Hệ Số Tăng Trưởng | BTCCO",
    description: "Tính toán dự phóng giá Bitcoin sau 6, 12 và 18 tháng kể từ thời điểm halving dựa trên hệ số nhân hiệu suất lịch sử của các chu kỳ 2012, 2016, 2020.",
    keywords: ["máy tính giá sau bitcoin halving","giá bitcoin sau halving tăng bao nhiêu","chu kỳ tăng giá sau halving","hệ số nhân giá bitcoin","dự phóng giá btc sau 2024"],
  },
  "may-tinh-don-bay-va-pnl-crypto": {
    title: "Máy Tính Đòn Bẩy & PnL Crypto — Ký Quỹ, Tỷ Lệ ROE & Rủi Ro | BTCCO",
    description: "Tính toán lợi nhuận tiềm năng, số tiền ký quỹ ban đầu cần thiết và mức rủi ro tối đa cho các lệnh phái sinh với đòn bẩy từ 2x đến 125x.",
    keywords: ["máy tính đòn bẩy và pnl crypto","tính tiền ký quỹ margin","tỷ lệ roe phái sinh bitcoin","công cụ tính futures crypto","quản trị rủi ro đòn bẩy btc"],
  },
  "may-tinh-phi-cay-atm-bitcoin": {
    title: "Máy Tính Phí Cây ATM Bitcoin — Tính Chênh Lệch & Phí Ẩn | BTCCO",
    description: "Tính toán tổng chi phí thực tế, mức phí giao dịch và độ chênh lệch tỷ giá ẩn khi mua bán Bitcoin bằng tiền mặt tại các cây ATM vật lý.",
    keywords: ["máy tính phí cây atm bitcoin","phí rút tiền tại bitcoin atm","chênh lệch giá tại atm crypto","mua btc bằng tiền mặt phí bao nhiêu","cây atm bitcoin"],
  },
  "may-tinh-xep-hang-giau-co-bitcoin": {
    title: "Máy Tính Thứ Hạng Giàu Có Bitcoin — Bạn Thuộc Top Mấy % Thế Giới | BTCCO",
    description: "Nhập số lượng coin sở hữu để khám phá bạn thuộc top bao nhiêu phần trăm người giàu nhất nắm giữ Bitcoin trên toàn cầu theo dữ liệu on-chain.",
    keywords: ["máy tính xếp hạng giàu có bitcoin","bao nhiêu người sở hữu 1 bitcoin","phân bố địa chỉ ví btc on chain","thứ hạng ví bitcoin","top ví giàu nhất bitcoin"],
  },
  "may-tinh-trung-binh-gia-crypto": {
    title: "Máy Tính Trung Bình Giá Crypto — Kỹ Thuật Buy The Dip | BTCCO",
    description: "Tính toán mức giá vào lệnh trung bình mới và điểm hòa vốn (breakeven) sau khi mua thêm coin trong các nhịp điều chỉnh giảm của thị trường.",
    keywords: ["máy tính trung bình giá crypto","cách trung bình giá dca down","giá mua trung bình bitcoin","kỹ thuật buy the dip btc","điểm hòa vốn crypto"],
  },
  "may-tinh-day-thi-truong-gau-bitcoin": {
    title: "Máy Tính Đáy Thị Trường Gấu Bitcoin — Mô Phỏng Mức Sụt Giảm | BTCCO",
    description: "Phân tích biên độ sụt giảm của các mùa đông tiền mã hóa trước đây (-84% năm 2018, -77% năm 2022) để xác định các vùng tạo đáy tiềm năng.",
    keywords: ["máy tính đáy thị trường gấu bitcoin","dự đoán đáy bitcoin","độ sụt giảm lịch sử btc downtrend","khi nào thị trường tạo đáy","bắt đáy bitcoin an toàn"],
  },
  "so-sanh-phi-giao-dich-san-crypto": {
    title: "So Sánh Phí Giao Dịch Sàn Crypto 2026 — Binance, OKX, Bybit | BTCCO",
    description: "So sánh biểu phí giao dịch Maker và Taker của các sàn Spot và Futures hàng đầu: Binance, OKX, Bybit, KuCoin, Gate.io và MEXC.",
    keywords: ["so sánh phí giao dịch sàn crypto","phí giao dịch binance và bybit","sàn crypto nào phí rẻ nhất","phí maker taker sàn coin","biểu phí giao dịch tiền mã hóa"],
  },
  "mo-hinh-stock-to-flow-bitcoin": {
    title: "Mô Hình Stock-to-Flow (S2F) Bitcoin — Đo Lường Độ Khan Hiếm Coin | BTCCO",
    description: "Phân tích mô hình định lượng Stock-to-Flow của PlanB: mối tương quan giữa chu kỳ halving, sự sụt giảm nguồn cung mới và định giá dài hạn của Bitcoin.",
    keywords: ["mô hình stock to flow bitcoin","s2f btc chart tiếng việt","đo lường độ khan hiếm bitcoin","dự báo giá btc theo planb","tỷ lệ trữ lượng trên lưu lượng btc"],
  },
  "may-tinh-nghi-huu-va-fire-voi-bitcoin": {
    title: "Máy Tính Nghỉ Hưu & Tự Do Tài Chính (FIRE) với Bitcoin | BTCCO",
    description: "Tính toán bạn cần bao nhiêu Bitcoin để nghỉ hưu sớm và tự do tài chính bền vững theo quy tắc rút tiền an toàn 4% của phong trào FIRE toàn cầu.",
    keywords: ["máy tính nghỉ hưu fire với bitcoin","nghỉ hưu sớm nhờ crypto","tự do tài chính với bitcoin fire","quy tắc 4 phần trăm bitcoin","sống bằng lãi bitcoin"],
  },
  "may-tinh-muc-tieu-chot-loi-take-profit": {
    title: "Máy Tính Mục Tiêu Chốt Lời (Take Profit) — Chiến Lược Thang Chốt Lời | BTCCO",
    description: "Lập chiến lược chốt lời từng phần nhiều tầng (thang Take Profit): tính toán mức giá bán trung bình gia quyền và tổng lợi nhuận thu về.",
    keywords: ["máy tính mục tiêu chốt lời","cách chốt lời crypto hiệu quả","thang take profit từng phần","giá chốt lời trung bình","chiến lược chốt lời btc"],
  },
};
